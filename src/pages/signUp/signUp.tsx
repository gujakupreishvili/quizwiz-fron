import { Link } from "react-router-dom";
import { ArrowIconLeft, SignUpImg } from "@/components";
import SignUpForm from "@/components/forms/signUpForm";
import SignUpModal from "@/modals/signUpModal/signUpModal";
import { useRedirectFrom } from "@/hook/useRedirectFrom";

export default function SignUp() {
  const from = useRedirectFrom();
  return (
    <>
    <div className=" hidden lg:flex items-start  h-screen">
      <div className="bg-signUpbgColor h-screen w-1/2">
        <SignUpImg />
      </div>
      <div className="w-1/2 flex flex-col ml-13.25">
        <Link to={from} className="flex items-center gap-2 mt-11 mb-8">
          <ArrowIconLeft />
          <p className="text-sm text-gray500 font-family-inter font-medium">
            Back
          </p>
        </Link>
        <h1 className="text-3xl font-extrabold font-family-raleway text-black mb-10 pl-7.25">
          Create account
        </h1>
        <SignUpForm />
        <h3 className="mt-9.5 pl-7.25">
          Already have an account?{" "}
          <Link to="/login">
            <span className="text-purple">Log in</span>
          </Link>
        </h3>
      </div>
    </div>
    <SignUpModal />
    </>
  );
}
