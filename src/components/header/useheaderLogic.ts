import { GET_USER_INFO_QUERY_KEY } from "@/config/queryKeys";
import { useAuth } from "@/hook/authHook/useAuth";
import { UserRequest } from "@/services/UserRequest";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export const useHeaderLogic = () => {
  const [checkHamburger, setCheckHamburger] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const queryClient = useQueryClient();

  const loggedIn = useAuth();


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
  
  return {
    checkHamburger,
    setCheckHamburger,
    loggedIn,
    logoutOpen,
    handleLogoutToggle,
    closeLogout,

  };
};
