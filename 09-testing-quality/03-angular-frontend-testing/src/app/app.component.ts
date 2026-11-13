import {Component,computed,signal} from '@angular/core';import {CommonModule} from '@angular/common';
@Component({selector:'app-root',standalone:true,imports:[CommonModule],template:`<main><p class="eyebrow">QUALITY ENGINEERING · ANGULAR</p><h1>Release checklist</h1><p>{{remaining()}} tasks remaining</p><ul><li *ngFor="let task of tasks()"><label><input type="checkbox" [checked]="task.done" (change)="toggle(task.id)"> {{task.title}}</label></li></ul></main>`})
export class AppComponent {
 readonly tasks=signal([{id:1,title:'Unit tests pass',done:true},{id:2,title:'API contract verified',done:false},{id:3,title:'Accessibility reviewed',done:false}]);
 readonly remaining=computed(()=>this.tasks().filter(t=>!t.done).length);
 toggle(id:number){this.tasks.update(items=>items.map(t=>t.id===id?{...t,done:!t.done}:t));}
}
