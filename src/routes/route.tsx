import { QuizList } from "@/components";
import { ROUTES } from "@/config";
import { MainLayout } from "@/layout";
import { Forgotpassword, Login, ResetPassword, SignUp } from "@/pages";

export const Route = [
  { path: ROUTES.SIGNUP, element: <SignUp /> },
  { path: ROUTES.LOGIN, element: <Login /> },
  { path: ROUTES.FORGOTPASSWORD, element: <Forgotpassword /> },
  { path: ROUTES.RESETPASSWORD, element: <ResetPassword /> },

  {
    path: ROUTES.HOME,
    element: <MainLayout />,
    children: [{ index: true, element: <QuizList /> }],
  },
];
