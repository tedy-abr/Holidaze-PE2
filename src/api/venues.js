import { BASE_URL, getAuthHeaders, handleResponse } from "./client";

export const venuesApi = {
  getAll: async (page = 1, limit = 28, searchQuery = "") => {
    let url = `${BASE_URL}/holidaze/venues?limit=${limit}&page=${page}&_owner=true&_bookings=true&sort=created&sortOrder=desc`;
    if (searchQuery.trim()) {
      url = `${BASE_URL}/holidaze/venues/search?q=${encodeURIComponent(searchQuery.trim())}&limit=${limit}&page=${page}&_owner=true&_bookings=true`;
    }
    const response = await fetch(url, {
      method: "GET",
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getOne: async (id) => {
    const response = await fetch(
      `${BASE_URL}/holidaze/venues/${id}?_owner=true&_bookings=true`,
      {
        method: "GET",
        headers: getAuthHeaders(),
      },
    );
    const result = await handleResponse(response);
    return result.data;
  },

  create: async (venueData) => {
    const response = await fetch(`${BASE_URL}/holidaze/venues`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(venueData),
    });
    const result = await handleResponse(response);
    return result.data;
  },

  update: async (id, venueData) => {
    const response = await fetch(`${BASE_URL}/holidaze/venues/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(venueData),
    });
    const result = await handleResponse(response);
    return result.data;
  },

  delete: async (id) => {
    const response = await fetch(`${BASE_URL}/holidaze/venues/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },
};
