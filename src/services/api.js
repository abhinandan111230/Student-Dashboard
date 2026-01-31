import axios from 'axios';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Fetch all users (students) from the API
 */
export async function fetchStudents() {
  const { data } = await api.get('/users');
  return data;
}

/**
 * Fetch a single user (student) by ID
 */
export async function fetchStudentById(id) {
  const { data } = await api.get(`/users/${id}`);
  return data;
}

export default api;
