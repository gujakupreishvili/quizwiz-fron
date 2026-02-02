import { ForgotPasswordImg } from "@/components";
import ResetPasswordForm from "@/components/forms/resetPasswordForm";
import ResetPasswordModal from "@/modals/resetPasswordModal/resetPasswordModal";

export default function ResetPassword() {
  return (
    <>
    <div className=" hidden lg:flex items-center h-screen">
      <div className="bg-pink100 h-screen w-1/2 flex items-center justify-center">
        <ForgotPasswordImg />
      </div>
      <div className="w-1/2 flex flex-col ml-13.25">
        <p>back</p>
        <div className="flex flex-col  mb-10 gap-2">
          <h1 className="text-3xl font-extrabold font-family-raleway text-black ">
            Reset password
          </h1>
          <p>Please type something you’ll remember</p>
        </div>
        <ResetPasswordForm />
      </div>
    </div>
    <ResetPasswordModal />
    </>
  );
}
