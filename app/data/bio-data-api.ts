import { fetchAPI } from '../lib/api';
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured");
}

export const getBioDataUserById = async (id: string) => {
  return fetchAPI(`${API_BASE_URL}/private/bio-data/${id}`);
};
