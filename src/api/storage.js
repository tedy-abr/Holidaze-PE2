export const getStoredAuth = () => {
  const token = localStorage.getItem("accessToken");
  const profile = localStorage.getItem("profile")
    ? JSON.parse(localStorage.getItem("profile"))
    : null;
  const apiKey = localStorage.getItem("apiKey");
  return { token, profile, apiKey };
};

export const storeAuth = (token, profile, apiKey) => {
  if (token) localStorage.setItem("accessToken", token);
  if (profile) localStorage.setItem("profile", JSON.stringify(profile));
  if (apiKey) localStorage.setItem("apiKey", apiKey);
};

export const clearAuth = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("profile");
  localStorage.removeItem("apiKey");
};
