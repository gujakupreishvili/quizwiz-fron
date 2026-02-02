import { ArrowIconLeft, ForgotPasswordImg } from "@/components";
import ForgotPasswordForm from "@/components/forms/forgotPasswordForm";
import ForgotPasswordModal from "@/modals/forgotPasswordModal/forgotPasswordModal";

export default function ForgotPassword() {
  return (
    <>
    <div className=" hidden lg:flex items-start h-screen">
      <div className="bg-pink100 h-screen w-1/2 flex items-center justify-center">
        <ForgotPasswordImg />
      </div>
      <div className="w-1/2 flex flex-col ml-13.25">
        <div className="flex items-center gap-2 mt-11 mb-15">
          <ArrowIconLeft />
          <p className="text-sm text-gray500 font-family-inter font-medium">
            Back
          </p>
        </div>
        <div className="flex flex-col  mb-10 gap-2 pl-7.25">
          <h1 className="text-3xl font-extrabold font-family-raleway text-black ">
            Forgot password?
          </h1>
          <p>
            Don’t worry! It happens. Please enter the email associated with your
            account.
          </p>
        </div>
        <ForgotPasswordForm />
      </div>
    </div>
    <ForgotPasswordModal />
    </>
  );
}
