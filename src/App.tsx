import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Forgotpassword, Login, ResetPassword, SignUp } from "./pages";

const router = createBrowserRouter([
  { path: "/signUp", element: <SignUp /> },
  { path: "/login", element: <Login /> },
  { path: "/forgotPassword", element: <Forgotpassword /> },
  { path: "/resetPassword", element: <ResetPassword /> },
]);
function App() {
  return <RouterProvider router={router} />;
}

export default App;
