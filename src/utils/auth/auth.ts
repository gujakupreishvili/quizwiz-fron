import { STORAGE_KEYS } from "@/config";

export const logoutUser = () => {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  window.dispatchEvent(new Event("authStatusChanged"));
};

export const isAuthenticated = (): boolean => {
  return !!localStorage.getItem(STORAGE_KEYS.TOKEN);
};

export const loginUser = (token: string) => {
  localStorage.setItem(STORAGE_KEYS.TOKEN, token);
  window.dispatchEvent(new Event("authStatusChanged"));
};
