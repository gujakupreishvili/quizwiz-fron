import { useAuth } from "@/hook/authHook/useAuth";
import { useState } from "react";

export const useHeaderLogic = () => {
  const [checkHamburger, setCheckHamburger] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);

  const loggedIn = useAuth();

  const handleLogoutToggle = () => {
    setLogoutOpen((prev) => !prev);
  };

  const closeLogout = () => {
    setLogoutOpen(false);
  };








  const [mobileSearchFocused, setMobileSearchFocused] = useState(false);

  const handleFocus = () => {
    if (window.innerWidth < 1024) setMobileSearchFocused(true);
  };

  const handleBlur = () => {
    if (window.innerWidth < 1024) {
      setTimeout(() => setMobileSearchFocused(false), 200);
    }
  };
  return {
    checkHamburger,
    setCheckHamburger,
    loggedIn,
    logoutOpen,
    handleLogoutToggle,
    closeLogout,
    mobileSearchFocused,
    handleFocus,
    handleBlur
  };
};
