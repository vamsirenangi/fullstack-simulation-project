import { api } from './client';

export async function getEmployees(search = '') {
  const { data } = await api.get('/employees', { params: { search } });
  return data;
}

export async function getEmployee(id) {
  const { data } = await api.get('/employees/' + id);
  return data;
}

export async function saveEmployee(employee, id) {
  const response = id
    ? await api.put('/employees/' + id, employee)
    : await api.post('/employees', employee);
  return response.data;
}

export async function getDepartments() {
  const { data } = await api.get('/departments');
  return data;
}

export async function getDashboard() {
  const { data } = await api.get('/dashboard');
  return data;
}
