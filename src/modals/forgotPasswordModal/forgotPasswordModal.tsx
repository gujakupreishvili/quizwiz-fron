import ForgotPasswordForm from "@/components/forms/forgotPasswordForm";

import { useNavigateModal } from "@/hook";

export default function ForgotPasswordModal() {
  const {handleContentClick, handleOverlayClick, visible} = useNavigateModal()
  return (
    <div
      className='lg:hidden absolute h-screen bg-black/8 backdrop-blur-xs w-full flex flex-col justify-end z-20'
      onClick={handleOverlayClick}
    >
      <div
        className={`bg-white h-[70vh] rounded-tr-3xl rounded-tl-3xl flex flex-col items-center w-full px-6 transition-transform duration-300 ease-out ${visible ? "translate-y-0" : "translate-y-full"}`}
        onClick={handleContentClick} 
      >
        <div onClick={handleOverlayClick} className="h-1 w-8.5 rounded-[100px] bg-gray500 mt-4 mb-12" ></div>
        <div className="flex">
          <h1 className="text-3xl font-extrabold font-family-raleway text-black">Forgot password?</h1>
        </div>
        <h3 className="mt-6 flex gap-3 mb-10 text-center">
        Don’t worry! It happens. Please enter the email associated with your account.
        </h3>
        <ForgotPasswordForm />
      </div>
    </div>
  );
}
