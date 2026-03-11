import { ROUTES } from "@/config";
import { useAuth } from "@/hook/authHook/useAuth";
import { useState } from "react";
import { useLocation } from "react-router-dom";

export const useHeaderLogic = () => {
  const [checkHamburger, setCheckHamburger] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const loggedIn = useAuth();
  const location = useLocation();

  const isListPage = location.pathname === ROUTES.LIST;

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
    isListPage
  };
};
