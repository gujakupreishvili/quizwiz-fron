import { ArrowIconLeft, Button, ForgotPasswordImg, Input } from "@/components";
import { UseForgotPassword } from "@/hook/authHook/useForgotPassword";



export default function ForgotPassword() {
  const {handleSubmit, onSubmit,register,errors} = UseForgotPassword()
  return (
    <div className=" hidden lg:flex items-start h-screen">
      <div className="bg-pink100 h-screen w-1/2 flex items-center justify-center">
        <ForgotPasswordImg />
      </div>
      <div className="w-1/2 flex flex-col ml-13.25">
      <div className="flex items-center gap-2 mt-11 mb-15">
        <ArrowIconLeft />
        <p className="text-sm text-gray500 font-family-inter font-medium">Back</p>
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
        <form
          onSubmit={handleSubmit(onSubmit)}
          action=""
          className="flex flex-col items-start  max-w-106.5 gap-6 pl-7.25"
        >
          <Input
            register={register("email")}
            label="Email address"
            placeholder="enter your email address"
            type="email"
            error={errors.email}
          />
          <Button type="submit"  text="Send"  className="w-full bg-black text-white text-lg font-family-inter font-semibold py-3.5 rounded-[0.625rem]"/>
        </form>
      </div>
    </div>
  );
}
