import { Link } from "react-router-dom";
import { ArrowIconLeft, HandShakeIcon, LoginImg } from "@/components";
import LoginForm from "@/components/forms/loginForm";
import LoginModal from "@/modals/loginModal/loginModal";
import { ROUTES } from "@/config";
import { useRedirectFrom } from "@/hook/useRedirectFrom";

export default function Login() {
  const from = useRedirectFrom();
  return (
    <>
      <div className="hidden lg:flex items-start h-screen">
        <div className="bg-yellow100 h-screen w-1/2 flex items-center justify-center">
          <LoginImg />
        </div>
        <div className="w-1/2 flex flex-col ml-13.25">
          <Link to={from} className="flex items-center gap-2 mt-11 mb-15">
            <ArrowIconLeft />
            <p className="text-sm text-gray500 font-family-inter font-medium">
              Back
            </p>
          </Link>
          <div className="flex items-center mb-10 gap-2 pl-7.25">
            <h1 className="text-3xl font-extrabold font-family-raleway text-black">
              Hi, Welcome!
            </h1>
            <HandShakeIcon />
          </div>
          <LoginForm />
          <h3 className="mt-9.5 pl-7.25">
            Already have an account?
            <Link to={ROUTES.SIGNUP}>
              <span className="text-purple">Sign up</span>
            </Link>
          </h3>
        </div>
      </div>
      <LoginModal />
    </>
  );
}
