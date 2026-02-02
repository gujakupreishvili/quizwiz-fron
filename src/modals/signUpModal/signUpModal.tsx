import SignUpForm from "@/components/forms/signUpForm";
import { useNavigateModal } from "@/hook";

export default function SignUpModal() {
  const {handleContentClick, handleOverlayClick} = useNavigateModal()
  return (
    <div
      className='lg:hidden absolute h-screen bg-black/8 backdrop-blur-xs w-full flex flex-col justify-end z-20'
      onClick={handleOverlayClick}
    >
      <div
        className='bg-white  rounded-tr-3xl rounded-tl-3xl flex flex-col items-center w-full px-6'
        onClick={handleContentClick} 
      >
        <div onClick={handleOverlayClick} className="h-1 w-8.5 rounded-[100px] bg-gray500 mt-4 mb-12" ></div>
        <div className="flex">
          <h1 className="text-3xl font-extrabold font-family-raleway text-black">Create account</h1>
        </div>
        <h3 className="mt-6 flex gap-3 mb-10">
        Already have an account? 
          <div>
            <span className="text-purple">Log in</span>
          </div>
        </h3>
        <SignUpForm/>
      </div>
    </div>
  );
}
