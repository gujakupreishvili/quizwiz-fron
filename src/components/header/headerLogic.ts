import { useState } from "react";

export const headerLogic = () => {
  const [logout, setLogout] = useState(false);
  const token = localStorage.getItem("token");
  const [checkHamburger, setCheckHamburger] = useState(false);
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
    token,
  };
};
