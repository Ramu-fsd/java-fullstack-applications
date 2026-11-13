import { request } from '../../api/http';
import type {
  CreateEmployeeRequest,
  Employee,
  PageResponse,
} from '../../types';

export const employeeApi = {
  list(page: number, size: number, search: string, signal?: AbortSignal) {
    const params = new URLSearchParams({
      page: String(page),
      size: String(size),
      sort: 'lastName,asc',
    });
    if (search.trim()) params.set('search', search.trim());

    return request<PageResponse<Employee>>(
      `/employees?${params.toString()}`,
      { signal },
    );
  },

  create(payload: CreateEmployeeRequest) {
    return request<Employee>('/employees', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
