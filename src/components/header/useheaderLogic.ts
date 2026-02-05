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

  return {
    checkHamburger,
    setCheckHamburger,
    loggedIn,
    logoutOpen,
    handleLogoutToggle,
    closeLogout,
  };
};
