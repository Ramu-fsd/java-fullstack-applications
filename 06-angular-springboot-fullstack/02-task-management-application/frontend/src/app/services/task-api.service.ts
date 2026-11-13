import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TaskItem } from './task.model';
@Injectable({providedIn:'root'})
export class TaskApiService {
  private readonly http=inject(HttpClient);
  private readonly baseUrl='http://localhost:8080/api/v1/tasks';
  findAll():Observable<TaskItem[]>{return this.http.get<TaskItem[]>(this.baseUrl);}
  create(value:{title:string;description:string}):Observable<TaskItem>{return this.http.post<TaskItem>(this.baseUrl,value);}
  changeStatus(id:number,status:TaskItem['status']):Observable<TaskItem>{return this.http.patch<TaskItem>(`${this.baseUrl}/${id}/status`,{status});}
}
