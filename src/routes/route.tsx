import { InternalErrorIcon, NotFoundIcon, QuizList } from "@/components";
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
import ErrorPage from "@/pages/errorPage/errorPage";
import LandingPage from "@/pages/landingPage/landingPage";
import { Navigate } from "react-router-dom";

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
      { index: true, element: <LandingPage  /> },
      { path: ROUTES.LIST, element: <QuizList /> },
      { path: ROUTES.ABOUT, element: <MoreAboutQuiz /> },
      {
        path: ROUTES.NOTFOUND,
        element: (
          <ErrorPage title="Oops!" errorCode="404" icon={NotFoundIcon} />
        ),
      },
      {
        path: "*",
        element: (
          <ErrorPage title="Oops!" errorCode="404" icon={NotFoundIcon} />
        ),
      },
      {
        path: ROUTES.INTERNAL,
        element: (
          <ErrorPage
            title=" Internal server"
            errorCode="500"
            icon={InternalErrorIcon}
          />
        ),
      },
    ],
  },
];
