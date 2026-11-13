import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Account, AccountTransaction } from './account.model';
@Injectable({providedIn:'root'})
export class AccountApiService {
  private readonly http=inject(HttpClient);
  private readonly baseUrl='http://localhost:8080/api/v1/accounts';
  findAll():Observable<Account[]>{return this.http.get<Account[]>(this.baseUrl);}
  transactions(id:number):Observable<AccountTransaction[]>{return this.http.get<AccountTransaction[]>(`${this.baseUrl}/${id}/transactions`);}
}
