import { useLocation } from "react-router-dom";
import { ROUTES } from "@/config";

export const useRedirectFrom = () => {
  const location = useLocation();
  return (location.state as { from?: { pathname: string } })?.from?.pathname || ROUTES.HOME;
}; 