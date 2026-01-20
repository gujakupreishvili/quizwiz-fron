import { Forgotpassword, Login, ResetPassword, SignUp } from "@/pages";

export const Route = [
  { path: "/signUp", element: <SignUp /> },
  { path: "/login", element: <Login /> },
  { path: "/forgotPassword", element: <Forgotpassword /> },
  { path: "/resetPassword", element: <ResetPassword /> },
];
