import { fetchAPI } from '../lib/api';
import { Connection, ConnectionResponseList, ConnectionStatus } from '../types/connection.types';
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured");
}


export const getConnectionRequestReceive = async(id: String): Promise<ConnectionResponseList> => {
  return fetchAPI(`${API_BASE_URL}/private/connection/receive/${id}`);
};
export const getConnectionRequestSend = async(id: String): Promise<ConnectionResponseList> => {
  return fetchAPI(`${API_BASE_URL}/private/connection/sent/${id}`);
};


export const getConnection = async(id: String): Promise<ConnectionResponseList> => {
  return fetchAPI(`${API_BASE_URL}/private/connection/${id}`);
};

export const updateConnectionStatus = async (
  id: String,
  connectionStatus: ConnectionStatus
): Promise<ConnectionResponseList> => {
  return fetchAPI(`${API_BASE_URL}/private/connection/${id}`, {
      method: "PUT",
      body: { status: connectionStatus.status }
    });
};

export const sendConnectionRequest = async(id: String, addresseeId: String) =>{
  return fetchAPI(`${API_BASE_URL}/private/connection/${id}`, {
    method: "POST",
    body: {addresseeId: addresseeId}
  })

}