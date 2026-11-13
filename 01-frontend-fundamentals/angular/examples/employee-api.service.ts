import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  CreateEmployeeRequest,
  Employee,
  PageResponse,
} from './employee.models';

@Injectable({ providedIn: 'root' })
export class EmployeeApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiBaseUrl}/employees`;

  list(page: number, size: number, search = ''): Observable<PageResponse<Employee>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sort', 'lastName,asc');

    if (search.trim()) params = params.set('search', search.trim());
    return this.http.get<PageResponse<Employee>>(this.baseUrl, { params });
  }

  create(payload: CreateEmployeeRequest): Observable<Employee> {
    return this.http.post<Employee>(this.baseUrl, payload);
  }
}
