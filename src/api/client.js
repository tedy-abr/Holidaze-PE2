import { getStoredAuth } from "./storage";

export const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://v2.api.noroff.dev";

export const getAuthHeaders = () => {
  const { token, apiKey } = getStoredAuth();
  const headers = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  if (apiKey) {
    headers["X-Noroff-API-Key"] = apiKey;
  }
  return headers;
};

export const handleResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData.errors?.[0]?.message || "Something went wrong";
    throw new Error(message);
  }
  if (response.status === 204) return null;
  return response.json();
};
