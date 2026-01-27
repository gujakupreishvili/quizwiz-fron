import { useLocation, useNavigate } from "react-router-dom";

export const filterHeaderNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const closeFilter = () => {
    navigate(`/${location.search}`);
  };

  return {
    closeFilter,
  };
};