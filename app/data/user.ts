import { fetchAPI } from '../lib/api';
import { User, UserList } from '../types/auth.types';
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured");
}


export const getUser = async (): Promise<UserList> => {
  return fetchAPI(`${API_BASE_URL}/private/users?page=0&size=10`);
};

export const getUserTree = async (id: string): Promise<UserList> => {
  return fetchAPI(`${API_BASE_URL}/private/users/tree/${id}?page=0&size=10`);
};
export const getFilterUsers = async (search: any): Promise<UserList> => {
  return fetchAPI(`${API_BASE_URL}/private/users?page=0&size=10&search=${search}`);
};
export const getUserById = async (id: string): Promise<User> => {
  return fetchAPI(`${API_BASE_URL}/private/users/${id}`);
};

export const getUserProfileById = async (id: string): Promise<any> => {
  return fetchAPI(`${API_BASE_URL}/private/profiles/${id}`);
};