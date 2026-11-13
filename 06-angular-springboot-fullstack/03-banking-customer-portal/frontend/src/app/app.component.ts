import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountApiService } from './account-api.service';
import { Account, AccountTransaction } from './account.model';
@Component({
  selector:'app-root',standalone:true,imports:[CommonModule],
  template:`
  <main class="shell">
    <header class="header"><div><div class="eyebrow">Full-stack portfolio · 03</div><h1>Customer Banking Portal</h1><p class="muted">Synthetic account overview and recent transactions.</p></div><div class="panel"><span class="muted">Accounts</span><div class="stat">{{accounts().length}}</div></div></header>
    @if(error()){<p class="error">{{error()}}</p>}
    <section class="grid"><section class="panel"><h2>My accounts</h2><div class="list">@for(account of accounts();track account.id){<button [class.secondary]="selected()?.id!==account.id" (click)="choose(account)">{{account.accountNumber}}</button>}</div></section>
      <section class="panel">@if(selected();as account){<span class="muted">Available balance · {{account.currency}}</span><div class="stat">{{account.availableBalance | number:'1.2-2'}} {{account.currency}}</div><p class="muted">{{account.accountHolder}} · {{account.accountNumber}}</p>}<h2>Recent transactions</h2>
        @if(transactions().length===0){<p class="empty">No transactions found.</p>}@else{<div class="list">@for(tx of transactions();track tx.id){<article class="item"><div><strong>{{tx.description}}</strong><span class="muted">{{tx.reference}} · {{tx.occurredAt | date:'mediumDate'}}</span></div><strong>{{tx.direction==='CREDIT'?'+':'−'}}{{tx.amount | number:'1.2-2'}}</strong></article>}</div>}
      </section>
    </section><p class="muted">Read-only synthetic demo. No real accounts or payment actions are available.</p>
  </main>`
})
export class AppComponent implements OnInit {
  private readonly api=inject(AccountApiService);
  readonly accounts=signal<Account[]>([]);readonly selected=signal<Account|null>(null);readonly transactions=signal<AccountTransaction[]>([]);readonly error=signal('');
  ngOnInit(){this.api.findAll().subscribe({next:rows=>{this.accounts.set(rows);if(rows.length)this.choose(rows[0]);},error:e=>this.error.set(e.message??'Unable to load accounts')});}
  choose(account:Account){this.selected.set(account);this.api.transactions(account.id).subscribe({next:rows=>{this.transactions.set(rows);this.error.set('');},error:e=>this.error.set(e.message??'Unable to load transactions')});}
}
