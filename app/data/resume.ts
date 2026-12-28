import { fetchAPI } from '../lib/api';
import { User } from '../types/auth.types';
import { ResumeData } from '../types/resume.types';
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured");
}

export const getResumeUserById = async (id: string):Promise<ResumeData> => {
  return fetchAPI(`${API_BASE_URL}/private/resume/${id}`);
};
