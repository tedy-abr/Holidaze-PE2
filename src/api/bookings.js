import { BASE_URL, getAuthHeaders, handleResponse } from "./client";

export const bookingsApi = {
  create: async (dateFrom, dateTo, guests, venueId) => {
    const response = await fetch(`${BASE_URL}/holidaze/bookings`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({
        dateFrom: new Date(dateFrom).toISOString(),
        dateTo: new Date(dateTo).toISOString(),
        guests: parseInt(guests),
        venueId,
      }),
    });
    const result = await handleResponse(response);
    return result.data;
  },
};
