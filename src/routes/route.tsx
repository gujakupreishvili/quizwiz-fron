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
  StartQuiz,
} from "@/pages";
import InternalError from "@/pages/internalError/internalError";
import LandingPage from "@/pages/landingPage/landingPage";
import NotFound from "@/pages/notFound/notFound";

export const Route = [
  { path: ROUTES.SIGNUP, element: <SignUp /> },
  { path: ROUTES.LOGIN, element: <Login /> },
  { path: ROUTES.FORGOTPASSWORD, element: <Forgotpassword /> },
  { path: ROUTES.RESETPASSWORD, element: <ResetPassword /> },
  { path: ROUTES.FILTER, element: <Filter /> },
  { path: ROUTES.START, element: <StartQuiz /> },

  {
    path: ROUTES.HOME,
    element: <MainLayout />,
    children: [
      { index: true, element: <QuizList /> },
      { path: ROUTES.LANDIGN, element: <LandingPage /> },
      ,
      { path: ROUTES.ABOUT, element: <MoreAboutQuiz /> },
      { path: ROUTES.NOTFOUND, element: <NotFound /> },
      { path: "*", element: <NotFound /> },
      {path: ROUTES.INTERNAL, element: <InternalError />}
    ],
  },
];
