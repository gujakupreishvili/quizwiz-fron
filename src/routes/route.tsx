import { QuizList } from "@/components";
import { ROUTES } from "@/config";
import { MainLayout } from "@/layout";
import {
  Forgotpassword,
  Login,
  ResetPassword,
  SignUp,
  Filter,
  MoreAboutQuiz,
} from "@/pages";
import LandingPage from "@/pages/landingPage/landingPage";

export const Route = [
  { path: ROUTES.SIGNUP, element: <SignUp /> },
  { path: ROUTES.LOGIN, element: <Login /> },
  { path: ROUTES.FORGOTPASSWORD, element: <Forgotpassword /> },
  { path: ROUTES.RESETPASSWORD, element: <ResetPassword /> },
  { path: ROUTES.FILTER, element: <Filter /> },

  {
    path: ROUTES.HOME,
    element: <MainLayout />,
    children: [
      
      { index: true, element: <QuizList /> },
      { path: ROUTES.LANDIGN, element: <LandingPage /> },
    ,
      { path: ROUTES.ABOUT, element: <MoreAboutQuiz /> },
    ],
  },
];
