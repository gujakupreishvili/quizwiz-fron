import SignUpForm from "@/components/forms/signUpForm";
import { ROUTES } from "@/config";
import { useNavigateModal } from "@/hook";
import { Link } from "react-router-dom";

export default function SignUpModal() {
  const { handleContentClick, handleOverlayClick, visible } = useNavigateModal();
  return (
    <div
      className="lg:hidden absolute h-screen bg-black/8 backdrop-blur-xs w-full flex flex-col justify-end z-20"
      onClick={handleOverlayClick}
    >
      <div
        className={`bg-white  h-[80vh]  rounded-tr-3xl rounded-tl-3xl flex flex-col items-center w-full px-6 transition-transform duration-300 ${visible ? "translate-y-0" : "translate-y-full"} `}
        onClick={handleContentClick}
      >
        <div
          onClick={handleOverlayClick}
          className="h-1 w-8.5 z-20 absolute  rounded-[100px] bg-gray500 mt-4 "
        ></div>
        <div className="flex mt-12">
          <h1 className="text-3xl font-extrabold font-family-raleway text-black">
            Create account
          </h1>
        </div>
        <h3 className="mt-6 flex gap-3 mb-10">
          Already have an account?
          <div>
            <Link to={ROUTES.LOGIN} className="text-purple">
              Log in
            </Link>
          </div>
        </h3>
        <SignUpForm />
      </div>
    </div>
  );
}
