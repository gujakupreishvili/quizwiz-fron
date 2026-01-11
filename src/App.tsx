import { createBrowserRouter, RouterProvider } from "react-router-dom"
import SignUp from "./pages/signUp"
import Login from "./pages/logIn"
import ForgotPassword from "./pages/forgotPassword"
import ResetPassword from "./pages/resetPassword"


const router =createBrowserRouter([
  {path:"/signUp" ,element:<SignUp/>},
  {path:'/login', element:<Login/>},
  {path:'/forgotPassword', element:<ForgotPassword/>},
  {path:'/resetPassword', element:<ResetPassword/>}

])

function App() {
  return ( <RouterProvider router={router} />)
}

export default App
