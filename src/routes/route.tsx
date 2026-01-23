import { ROUTES } from "@/config";
import { Forgotpassword, Login, ResetPassword, SignUp } from "@/pages";

export const Route = [
  { path: ROUTES.SIGNUP, element: <SignUp /> },
  { path: ROUTES.LOGIN, element: <Login /> },
  { path: ROUTES.FORGOTPASSWORD, element: <Forgotpassword /> },
  { path: ROUTES.RESETPASSWORD, element: <ResetPassword /> },
];
