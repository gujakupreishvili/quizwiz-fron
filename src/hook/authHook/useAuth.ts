import { STORAGE_KEYS } from "@/config";
import { useEffect, useState } from "react";

export const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem(STORAGE_KEYS.TOKEN)
  );
  useEffect(() => {
    const handleAuthChange = () => {
      setIsLoggedIn(!!localStorage.getItem(STORAGE_KEYS.TOKEN));
    };

    window.addEventListener("authStatusChanged", handleAuthChange);

    return () => {
      window.removeEventListener("authStatusChanged", handleAuthChange);
    };
  }, []);

  return isLoggedIn;
};
