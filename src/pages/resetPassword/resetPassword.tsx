import { EyeIcon, ForgotPasswordImg, Input } from "@/components";
import { UseResetPassword } from "@/hook/authHook/useResetPassword";



export default function ResetPassword() {
  const {handleSubmit,onSubmit, errors, register} = UseResetPassword()
 
  return (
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
        <form
          onSubmit={handleSubmit(onSubmit)}
          action=""
          className="flex flex-col items-start  max-w-106.5 gap-6"
        >
          <Input
            register={register("password")}
            label="New Password"
            placeholder="must be 3 characters"
            type="password"
            rightIcon={EyeIcon}
            error={errors.password}
          />
          <Input
            register={register("confirmPassword")}
            label="Confrim Password"
            placeholder="repaet password"
            type="password"
            rightIcon={EyeIcon}
            error={errors.confirmPassword}
          />
          <button>reset</button>
        </form>
      </div>
    </div>
  );
}
