import { fetchAPI } from '../lib/api';
import { ConversationList, Conversation } from '../types/conversation.types';
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured");
}



export const getConversation = async(id: String): Promise<Conversation[]> => {
  return fetchAPI(`${API_BASE_URL}/private/conversation/${id}`);
};

export const getIfConversationExist = async(id: String, participantId: String): Promise<Boolean[]> => {
  return fetchAPI(`${API_BASE_URL}/private/conversation/${id}/${participantId}`);
};

export const createConversation = async(userId: String, participantId: String) =>{
  return fetchAPI(`${API_BASE_URL}/private/conversation/${userId}`,
    {method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: {participantId}}
  )
}