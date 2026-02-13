import { Navigate } from "react-router-dom";
import { ROUTES } from "@/config";
import { useAuth } from "@/hook/authHook/useAuth";
import type { guestProps } from "./guesType";



const Guest = ({ children }: guestProps) => {
  const isLoggedIn = useAuth();

  if (isLoggedIn) {
    return <Navigate to={ROUTES.NOTFOUND} replace />;
  }

  return <>{children}</>;
};

export default Guest;
