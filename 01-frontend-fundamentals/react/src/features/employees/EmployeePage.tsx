import { FormEvent, useEffect, useState } from 'react';
import { ApiError } from '../../api/http';
import { StateMessage } from '../../components/StateMessage';
import { employeeApi } from './employeeApi';
import type { Employee, PageResponse } from '../../types';

const EMPTY_PAGE: PageResponse<Employee> = {
  content: [], page: 0, size: 10, totalElements: 0, totalPages: 0,
};

export function EmployeePage() {
  const [data, setData] = useState(EMPTY_PAGE);
  const [page, setPage] = useState(0);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function loadEmployees(signal?: AbortSignal) {
    setLoading(true);
    setError(null);
    try {
      const result = await employeeApi.list(page, 10, search, signal);
      setData(result);
    } catch (cause) {
      if (signal?.aborted) return;
      setError(cause instanceof Error ? cause.message : 'Unable to load employees.');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    void loadEmployees(controller.signal);
    return () => controller.abort();
    // loadEmployees is intentionally defined per render; dependencies are the query inputs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search]);

  function applySearch(event: FormEvent) {
    event.preventDefault();
    setPage(0);
    setSearch(searchInput.trim());
  }

  async function createEmployee(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    setSaving(true);
    const form = event.currentTarget;
    const values = new FormData(form);
    try {
      await employeeApi.create({
        firstName: String(values.get('firstName')).trim(),
        lastName: String(values.get('lastName')).trim(),
        email: String(values.get('email')).trim(),
        department: String(values.get('department')),
      });
      form.reset();
      await loadEmployees();
    } catch (cause) {
      if (cause instanceof ApiError && cause.status === 409) {
        setFormError('An employee with these details may already exist.');
      } else {
        setFormError(cause instanceof Error ? cause.message : 'Unable to save employee.');
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="container">
      <header className="page-header">
        <div>
          <p className="eyebrow">FRONTEND FUNDAMENTALS</p>
          <h1>Employee directory</h1>
          <p className="muted">React + TypeScript · REST API integration</p>
        </div>
        <span className="tag">Demo application</span>
      </header>

      <section className="panel">
        <h2>Create employee</h2>
        <form className="form-grid" onSubmit={createEmployee}>
          <label>First name<input name="firstName" minLength={2} maxLength={80} required /></label>
          <label>Last name<input name="lastName" minLength={2} maxLength={80} required /></label>
          <label>Email<input name="email" type="email" maxLength={254} required /></label>
          <label>Department
            <select name="department" required defaultValue="">
              <option value="" disabled>Select department</option>
              <option>Engineering</option><option>Finance</option><option>Operations</option>
            </select>
          </label>
          <div className="form-actions">
            <button disabled={saving}>{saving ? 'Saving…' : 'Add employee'}</button>
            {formError && <span className="error" role="alert">{formError}</span>}
          </div>
        </form>
      </section>

      <section className="panel">
        <div className="section-heading">
          <div><h2>Employees</h2><p className="muted">{data.totalElements} total records</p></div>
          <form className="search" onSubmit={applySearch}>
            <input aria-label="Search employees" placeholder="Search employees" value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)} />
            <button type="submit">Search</button>
          </form>
        </div>

        {loading ? <StateMessage title="Loading employees" message="Please wait while records are fetched." /> :
          error ? <StateMessage title="Could not load employees" message={error}
            action={<button onClick={() => void loadEmployees()}>Try again</button>} /> :
          data.content.length === 0 ? <StateMessage title="No employees found" message="Try another search or add an employee." /> :
          <div className="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Email</th><th>Department</th></tr></thead>
              <tbody>{data.content.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.firstName} {employee.lastName}</td>
                  <td>{employee.email}</td>
                  <td>{employee.department}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        }

        <div className="pagination">
          <button disabled={page <= 0 || loading} onClick={() => setPage((value) => value - 1)}>Previous</button>
          <span>Page {data.totalPages === 0 ? 0 : page + 1} of {data.totalPages}</span>
          <button disabled={loading || page + 1 >= data.totalPages} onClick={() => setPage((value) => value + 1)}>Next</button>
        </div>
      </section>
      <footer>API base URL is configured through <code>VITE_API_BASE_URL</code>.</footer>
    </main>
  );
}
