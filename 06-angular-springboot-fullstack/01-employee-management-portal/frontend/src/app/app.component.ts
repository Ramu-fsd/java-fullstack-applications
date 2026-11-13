import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmployeeApiService } from './employee-api.service';
import { Employee } from './employee.model';
@Component({
  selector:'app-root', standalone:true, imports:[ReactiveFormsModule],
  template:`
  <main class="shell">
    <header class="header"><div><div class="eyebrow">Full-stack portfolio · 01</div><h1>Employee Management</h1><p class="muted">Angular standalone UI connected to Spring Boot REST APIs.</p></div><div class="panel"><span class="muted">Employees</span><div class="stat">{{ employees().length }}</div></div></header>
    <section class="grid">
      <form class="panel" [formGroup]="form" (ngSubmit)="create()"><h2>Add employee</h2>
        <div class="field"><label>Name</label><input formControlName="name"></div>
        <div class="field"><label>Email</label><input formControlName="email" type="email"></div>
        <div class="field"><label>Department</label><input formControlName="department"></div>
        <button type="submit" [disabled]="form.invalid">Create employee</button>
      </form>
      <section class="panel"><div class="header"><h2>Directory</h2><button class="secondary" (click)="load()">Refresh</button></div>
        @if(error()){<p class="error">{{error()}}</p>}
        @if(employees().length===0){<p class="empty">No employees found.</p>} @else {
          <div class="list">@for (employee of employees(); track employee.id) {
            <article class="item"><div><strong>{{employee.name}}</strong><span class="muted">{{employee.email}} · {{employee.department}}</span></div><button class="danger" (click)="remove(employee.id)">Delete</button></article>
          }</div>
        }
      </section>
    </section>
  </main>`
})
export class AppComponent implements OnInit {
  private readonly api=inject(EmployeeApiService);
  private readonly fb=inject(FormBuilder);
  readonly employees=signal<Employee[]>([]);
  readonly error=signal('');
  readonly form=this.fb.nonNullable.group({name:['',Validators.required],email:['',[Validators.required,Validators.email]],department:['',Validators.required]});
  ngOnInit(){this.load();}
  load(){this.api.findAll().subscribe({next:v=>{this.employees.set(v);this.error.set('');},error:e=>this.error.set(e.message??'Unable to load employees')});}
  create(){if(this.form.invalid)return;this.api.create(this.form.getRawValue()).subscribe({next:()=>{this.form.reset();this.load();},error:e=>this.error.set(e.message??'Unable to save employee')});}
  remove(id:number){this.api.delete(id).subscribe({next:()=>this.load(),error:e=>this.error.set(e.message??'Unable to delete employee')});}
}
