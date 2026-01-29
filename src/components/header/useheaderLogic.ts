import { useIsLoggedIn } from "@/hook";
import { useState } from "react";

export const useHeaderLogic = () => {
  const [logout, setLogout] = useState(false);
  const [checkHamburger, setCheckHamburger] = useState(false);

  const loggedIn = useIsLoggedIn();

  const handleLgoutToogle = () => {
    setLogout(!logout);
  };

  const handleHamburgerToogle = () => {
    setCheckHamburger(!checkHamburger);
  };

  return {
    logout,
    setCheckHamburger,
    handleLgoutToogle,
    handleHamburgerToogle,
    checkHamburger,
    loggedIn,
  };
};
