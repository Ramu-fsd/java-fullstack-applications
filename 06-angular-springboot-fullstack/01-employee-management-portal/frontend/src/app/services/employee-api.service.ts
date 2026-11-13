import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from './employee.model';
@Injectable({providedIn:'root'})
export class EmployeeApiService {
  private readonly http=inject(HttpClient);
  private readonly baseUrl='http://localhost:8080/api/v1/employees';
  findAll():Observable<Employee[]>{return this.http.get<Employee[]>(this.baseUrl);}
  create(value:Omit<Employee,'id'>):Observable<Employee>{return this.http.post<Employee>(this.baseUrl,value);}
  delete(id:number):Observable<void>{return this.http.delete<void>(`${this.baseUrl}/${id}`);}
}
