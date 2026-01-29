import { STORAGE_KEYS } from "@/config";

export const useIsLoggedIn = (): boolean => {
  return Boolean(localStorage.getItem(STORAGE_KEYS.TOKEN));
};
