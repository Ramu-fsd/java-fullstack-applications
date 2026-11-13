import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';
import { EmployeeApiService } from './employee-api.service';
import { Employee, PageResponse } from './employee.models';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section>
      <h2>Employees</h2>
      <form (submit)="searchEmployees($event)">
        <label for="search">Search employees</label>
        <input id="search" [value]="searchTerm()" (input)="searchTerm.set($any($event.target).value)" />
        <button type="submit">Search</button>
      </form>

      <p *ngIf="loading()">Loading employees…</p>
      <p role="alert" *ngIf="error()">{{ error() }}</p>
      <p *ngIf="!loading() && !error() && data().content.length === 0">No employees found.</p>

      <table *ngIf="!loading() && !error() && data().content.length > 0">
        <thead><tr><th>Name</th><th>Email</th><th>Department</th></tr></thead>
        <tbody>
          <tr *ngFor="let employee of data().content">
            <td>{{ employee.firstName }} {{ employee.lastName }}</td>
            <td>{{ employee.email }}</td>
            <td>{{ employee.department }}</td>
          </tr>
        </tbody>
      </table>

      <button type="button" [disabled]="page() <= 0 || loading()" (click)="changePage(page() - 1)">Previous</button>
      <span>Page {{ data().totalPages === 0 ? 0 : page() + 1 }} of {{ data().totalPages }}</span>
      <button type="button" [disabled]="loading() || page() + 1 >= data().totalPages"
        (click)="changePage(page() + 1)">Next</button>
    </section>
  `,
})
export class EmployeeListComponent {
  private readonly api = inject(EmployeeApiService);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly page = signal(0);
  readonly searchTerm = signal('');
  readonly data = signal<PageResponse<Employee>>({
    content: [], page: 0, size: 10, totalElements: 0, totalPages: 0,
  });

  constructor() {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api.list(this.page(), 10, this.searchTerm())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (result) => this.data.set(result),
        error: (cause: HttpErrorResponse) => {
          this.error.set(cause.error?.detail ?? 'Unable to load employees. Please try again.');
        },
      });
  }

  searchEmployees(event: Event): void {
    event.preventDefault();
    this.page.set(0);
    this.load();
  }

  changePage(nextPage: number): void {
    this.page.set(nextPage);
    this.load();
  }
}
