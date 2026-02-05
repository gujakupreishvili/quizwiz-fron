import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Route } from "@/routes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./toast.css";
import {
  ToastErrorIcon,
  ToastSuccessIcon,
  ToastWarningIcon,
} from "./components";

const router = createBrowserRouter(Route);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        closeButton={false} 
        rtl={false}
        pauseOnFocusLoss={false}
        draggable={false}
        pauseOnHover
        className="custom-toast-container"
        icon={({ type }) => {
          switch (type) {
            case "success":
              return <ToastSuccessIcon />;
            case "error":
              return <ToastErrorIcon />;
            case "warning":
              return <ToastWarningIcon />;
            default:
              return null;
          }
        }}
      />
    </>
  );
}

export default App;
