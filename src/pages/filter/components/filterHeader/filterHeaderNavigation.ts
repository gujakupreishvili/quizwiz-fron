import { ROUTES } from "@/config";
import { useLocation, useNavigate } from "react-router-dom";

export const filterHeaderNavigation = () => {
  const navigate = useNavigate();
  // const location = useLocation();


  return {
    // closeFilter,
    navigate
  };
};