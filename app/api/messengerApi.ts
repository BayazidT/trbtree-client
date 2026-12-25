import { fetchAPI } from "../lib/api";
import { Message } from "../types/message.types";
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured");
}

export const sendMessage = async (message: Message, userId: string) => {
 return fetchAPI(`${API_BASE_URL}/private/message/${userId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: message
  }); 
}

export const getMessages = async (userId: string ): Promise<Message[]> =>{
  return fetchAPI(`${API_BASE_URL}/private/message/${userId}`);
}