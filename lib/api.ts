import { supabase } from "./supabase";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

async function getHeaders(): Promise<HeadersInit> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  
  const { data } = await supabase.auth.getSession();
  if (data?.session?.access_token) {
    headers["Authorization"] = `Bearer ${data.session.access_token}`;
  }
  
  return headers;
}

export const api = {
  async get(endpoint: string) {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "GET",
      headers: await getHeaders(),
    });
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ detail: "Request failed" }));
      throw new Error(errorData.detail || `HTTP error! status: ${res.status}`);
    }
    return res.json();
  },

  async post(endpoint: string, body: any) {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: await getHeaders(),
      body: JSON.stringify(body),
    });
    if (res.status === 204) return null;
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ detail: "Request failed" }));
      throw new Error(errorData.detail || `HTTP error! status: ${res.status}`);
    }
    return res.json();
  },

  async put(endpoint: string, body: any) {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "PUT",
      headers: await getHeaders(),
      body: JSON.stringify(body),
    });
    if (res.status === 204) return null;
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ detail: "Request failed" }));
      throw new Error(errorData.detail || `HTTP error! status: ${res.status}`);
    }
    return res.json();
  },

  async delete(endpoint: string) {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "DELETE",
      headers: await getHeaders(),
    });
    if (res.status === 204) return null;
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ detail: "Request failed" }));
      throw new Error(errorData.detail || `HTTP error! status: ${res.status}`);
    }
    return res.json();
  }
};
