import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskApiService } from './task-api.service';
import { TaskItem } from './task.model';
@Component({
  selector:'app-root',standalone:true,imports:[ReactiveFormsModule],
  template:`
  <main class="shell">
    <header class="header"><div><div class="eyebrow">Full-stack portfolio · 02</div><h1>Task Management</h1><p class="muted">Track work through a simple status lifecycle.</p></div><div class="panel"><span class="muted">Open work</span><div class="stat">{{ openCount() }}</div></div></header>
    <section class="grid">
      <form class="panel" [formGroup]="form" (ngSubmit)="create()"><h2>Create task</h2><div class="field"><label>Title</label><input formControlName="title"></div><div class="field"><label>Description</label><input formControlName="description"></div><button [disabled]="form.invalid">Add task</button></form>
      <section class="panel"><div class="header"><h2>Work queue</h2><select [value]="filter()" (change)="filter.set($any($event.target).value)"><option value="ALL">All</option><option value="OPEN">Open</option><option value="IN_PROGRESS">In progress</option><option value="DONE">Done</option></select></div>
        @if(error()){<p class="error">{{error()}}</p>}
        @if(visible().length===0){<p class="empty">No tasks in this view.</p>} @else {<div class="list">@for(task of visible();track task.id){<article class="item"><div><strong>{{task.title}}</strong><span class="muted">{{task.description}} · {{task.status}}</span></div><div><button class="secondary" (click)="change(task,'OPEN')">Open</button> <button class="secondary" (click)="change(task,'IN_PROGRESS')">Start</button> <button (click)="change(task,'DONE')">Done</button></div></article>}</div>}
      </section>
    </section>
  </main>`
})
export class AppComponent implements OnInit {
  private readonly api=inject(TaskApiService);private readonly fb=inject(FormBuilder);
  readonly tasks=signal<TaskItem[]>([]);readonly filter=signal('ALL');readonly error=signal('');
  readonly openCount=computed(()=>this.tasks().filter(t=>t.status!=='DONE').length);
  readonly visible=computed(()=>this.filter()==='ALL'?this.tasks():this.tasks().filter(t=>t.status===this.filter()));
  readonly form=this.fb.nonNullable.group({title:['',Validators.required],description:['']});
  ngOnInit(){this.load();}
  load(){this.api.findAll().subscribe({next:v=>{this.tasks.set(v);this.error.set('');},error:e=>this.error.set(e.message??'Unable to load tasks')});}
  create(){if(this.form.invalid)return;this.api.create(this.form.getRawValue()).subscribe({next:()=>{this.form.reset();this.load();},error:e=>this.error.set(e.message??'Unable to create task')});}
  change(task:TaskItem,status:TaskItem['status']){this.api.changeStatus(task.id,status).subscribe({next:()=>this.load(),error:e=>this.error.set(e.message??'Unable to update task')});}
}
