import { BASE_URL, getAuthHeaders, handleResponse } from "./client";

export const profilesApi = {
  updateAvatar: async (name, avatarUrl) => {
    const response = await fetch(`${BASE_URL}/holidaze/profiles/${name}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify({
        avatar: { url: avatarUrl, alt: `${name}'s profile picture` },
      }),
    });
    const result = await handleResponse(response);
    return result.data;
  },

  updateBanner: async (name, bannerUrl) => {
    const response = await fetch(`${BASE_URL}/holidaze/profiles/${name}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify({
        banner: { url: bannerUrl, alt: `${name}'s profile banner` },
      }),
    });
    const result = await handleResponse(response);
    return result.data;
  },

  getBookings: async (name) => {
    const response = await fetch(
      `${BASE_URL}/holidaze/profiles/${name}/bookings?_venue=true`,
      {
        method: "GET",
        headers: getAuthHeaders(),
      },
    );
    const result = await handleResponse(response);
    return result.data;
  },

  getVenues: async (name) => {
    const response = await fetch(
      `${BASE_URL}/holidaze/profiles/${name}/venues?_bookings=true&_customer=true`,
      {
        method: "GET",
        headers: getAuthHeaders(),
      },
    );
    const result = await handleResponse(response);
    return result.data;
  },
};
