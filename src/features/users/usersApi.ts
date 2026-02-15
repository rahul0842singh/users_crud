import axios from 'axios';
import type { User, UserCreateInput } from './types';

const baseURL = import.meta.env.VITE_API_BASE_URL ?? 'https://mock-json-web-server.onrender.com';

export const http = axios.create({
  baseURL,
  timeout: 15000,
});

export async function listUsers(): Promise<User[]> {
  const res = await http.get<User[]>('/users');
  return res.data;
}

export async function createUser(payload: UserCreateInput): Promise<User> {
  const res = await http.post<User>('/users', payload);
  return res.data;
}

export async function updateUser(id: number, payload: Partial<UserCreateInput>): Promise<User> {
  const res = await http.patch<User>(`/users/${id}`, payload);
  return res.data;
}

export async function deleteUser(id: number): Promise<void> {
  await http.delete(`/users/${id}`);
}
