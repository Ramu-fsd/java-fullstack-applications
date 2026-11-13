import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { catchError, of } from 'rxjs';
type Order={id:number;customerName:string;product:string;total:number;status:string;createdAt:string};
@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule],template:`
<main class="shell"><header><div><small>ENTERPRISE PORTFOLIO · OPERATIONS</small><h1>Order management</h1><p>Track order lifecycle and operational status</p></div><span class="pill">Demo environment</span></header>
<section class="metrics"><article><label>Total orders</label><strong>{{orders().length}}</strong></article><article><label>Awaiting action</label><strong>{{openCount()}}</strong></article><article><label>Completed</label><strong>{{completedCount()}}</strong></article></section>
<section class="panel"><h2>Create order</h2><form (ngSubmit)="create()" class="form"><input name="customer" [(ngModel)]="customer" placeholder="Customer name" required><input name="product" [(ngModel)]="product" placeholder="Product" required><input name="total" [(ngModel)]="total" type="number" min="0.01" step="0.01" required><button>Create order</button></form><p class="error" *ngIf="error()">{{error()}}</p><p class="success" *ngIf="message()">{{message()}}</p></section>
<section class="panel"><div class="toolbar"><h2>Orders</h2><input aria-label="Search orders" placeholder="Search customer or product" [ngModel]="query()" (ngModelChange)="query.set($event)"></div><div class="table-wrap"><table><thead><tr><th>ID</th><th>Customer</th><th>Product</th><th>Total</th><th>Status</th><th>Next action</th></tr></thead><tbody><tr *ngFor="let o of filtered()"><td>#{{o.id}}</td><td>{{o.customerName}}</td><td>{{o.product}}</td><td>{{o.total | currency:'INR'}}</td><td><span class="pill">{{o.status}}</span></td><td><button *ngIf="o.status==='CREATED'" (click)="change(o,'CONFIRMED')">Confirm</button><button *ngIf="o.status==='CONFIRMED'" (click)="change(o,'FULFILLED')">Fulfil</button><button class="secondary" *ngIf="o.status==='CREATED'||o.status==='CONFIRMED'" (click)="change(o,'CANCELLED')">Cancel</button><span *ngIf="o.status==='FULFILLED'||o.status==='CANCELLED'">—</span></td></tr></tbody></table></div></section></main>`})
export class AppComponent {
 private http=inject(HttpClient); readonly orders=signal<Order[]>([]); readonly query=signal(''); readonly error=signal(''); readonly message=signal('');
 customer='';product='';total=1000;
 readonly filtered=computed(()=>this.orders().filter(o=>(o.customerName+' '+o.product).toLowerCase().includes(this.query().toLowerCase())));
 readonly openCount=computed(()=>this.orders().filter(o=>['CREATED','CONFIRMED'].includes(o.status)).length);
 readonly completedCount=computed(()=>this.orders().filter(o=>o.status==='FULFILLED').length);
 constructor(){this.load();}
 load(){this.http.get<Order[]>('http://localhost:8081/api/orders').pipe(catchError(()=>{this.error.set('Cannot reach API. Start the backend on port 8081.');return of([]);})).subscribe(v=>this.orders.set(v));}
 create(){this.error.set('');this.message.set('');this.http.post<Order>('http://localhost:8081/api/orders',{customerName:this.customer,product:this.product,total:this.total}).subscribe({next:o=>{this.message.set('Order #'+o.id+' created');this.customer='';this.product='';this.load();},error:e=>this.error.set(e.error?.error||'Unable to create order')});}
 change(o:Order,status:string){this.error.set('');this.http.patch<Order>(`http://localhost:8081/api/orders/${o.id}/status`,{status}).subscribe({next:()=>{this.message.set('Order status updated');this.load();},error:e=>this.error.set(e.error?.error||'Unable to update order')});}
}
