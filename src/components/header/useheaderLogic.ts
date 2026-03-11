import { ROUTES } from "@/config";
import { GET_USER_INFO_QUERY_KEY } from "@/config/queryKeys";
import { useAuth } from "@/hook/authHook/useAuth";
import { UserRequest } from "@/services/UserRequest";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export const useHeaderLogic = () => {
  const [checkHamburger, setCheckHamburger] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const queryClient = useQueryClient();
  

  const loggedIn = useAuth();
  const location = useLocation();

  const isListPage = location.pathname === ROUTES.LIST;
  const isHomePage = location.pathname === ROUTES.HOME;


  const handleLogoutToggle = () => {
    setLogoutOpen((prev) => !prev);
  };

  const closeLogout = () => {
    setLogoutOpen(false);
  };

  useEffect(() => {
    queryClient.prefetchQuery({
      queryKey: [GET_USER_INFO_QUERY_KEY],
      queryFn: UserRequest,
    });
  }, []);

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
    handleBlur,
    isListPage,
    isHomePage,
    location
  };
};
