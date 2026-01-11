import Input from "../components/input/input";

export default function ForgotPassword() {
  return (
    <div className=" hidden lg:flex items-center h-screen">
    <div className="bg-[#FCE7F1] h-screen w-1/2 flex items-center justify-center">
      <img src="/forgotPasswordImg.svg" alt="" />
    </div>
    <div className="w-1/2 flex flex-col ml-13.25">
      <p>back</p>
      <div className="flex flex-col  mb-10 gap-2">
        <h1 className="text-[30px] font-extrabold font-family-raleway text-black ">
        Forgot password?
        </h1>
       <p>Don’t worry! It happens. Please enter the email associated with your account.</p>
      </div>
      <form
        action=""
        className="flex flex-col items-start  max-w-106.5 gap-6"
      >
        <Input label="Email address" placeholder="enter your email address" type="email" />
      </form>
    </div>
  </div>
  )
}
