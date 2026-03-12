
import {useNavigate } from "react-router-dom";

export const filterHeaderNavigation = () => {
  const navigate = useNavigate();



  return {
    navigate
  };
};