import { BASE_URL, handleResponse } from "./client";
import { storeAuth } from "./storage";

export const authApi = {
  register: async (name, email, password, avatarUrl, isVenueManager) => {
    const body = {
      name,
      email,
      password,
      venueManager: isVenueManager,
    };
    if (avatarUrl) {
      body.avatar = { url: avatarUrl, alt: `${name}'s avatar` };
    }

    const response = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return handleResponse(response);
  },

  login: async (email, password) => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const result = await handleResponse(response);

    const { accessToken, ...basicProfile } = result.data;

    // Once successfully logged in, generate an API Key using the new access token
    const apiKeyResult = await fetch(`${BASE_URL}/auth/create-api-key`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ name: "Holidaze Web App Key" }),
    }).then((res) => res.json());

    const apiKey = apiKeyResult.data?.key;
    const fullProfileResult = await fetch(
      `${BASE_URL}/holidaze/profiles/${basicProfile.name}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${accessToken}`,
          "X-Noroff-API-Key": apiKey,
        },
      },
    ).then((res) => res.json());

    // Merge the full profile with the basic one as fallback
    const profile = fullProfileResult.data || basicProfile;

    // Saving auth data to localStorage to keep the user logged in after a refresh
    storeAuth(accessToken, profile, apiKey);

    return { profile, token: accessToken, apiKey };
  },
};
