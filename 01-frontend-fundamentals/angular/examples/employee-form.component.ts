import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmployeeApiService } from './employee-api.service';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>First name
        <input formControlName="firstName" />
      </label>
      <small *ngIf="form.controls.firstName.touched && form.controls.firstName.invalid">
        Enter at least 2 characters.
      </small>

      <label>Last name
        <input formControlName="lastName" />
      </label>
      <small *ngIf="form.controls.lastName.touched && form.controls.lastName.invalid">
        Enter at least 2 characters.
      </small>

      <label>Email
        <input type="email" formControlName="email" />
      </label>
      <small *ngIf="form.controls.email.touched && form.controls.email.invalid">
        Enter a valid email address.
      </small>

      <label>Department
        <select formControlName="department">
          <option value="">Select department</option>
          <option value="Engineering">Engineering</option>
          <option value="Finance">Finance</option>
          <option value="Operations">Operations</option>
        </select>
      </label>

      <button type="submit" [disabled]="form.invalid || saving()">Create employee</button>
      <p role="status" *ngIf="success()">Employee created.</p>
      <p role="alert" *ngIf="error()">{{ error() }}</p>
    </form>
  `,
})
export class EmployeeFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(EmployeeApiService);
  readonly saving = signal(false);
  readonly success = signal(false);
  readonly error = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
    department: ['', Validators.required],
  });

  submit(): void {
    if (this.form.invalid || this.saving()) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.success.set(false);
    this.error.set(null);

    this.api.create(this.form.getRawValue()).subscribe({
      next: () => {
        this.form.reset();
        this.success.set(true);
        this.saving.set(false);
      },
      error: () => {
        this.error.set('Unable to create employee. Please review the details and try again.');
        this.saving.set(false);
      },
    });
  }
}
