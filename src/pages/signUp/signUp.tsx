import { Link } from "react-router-dom";
import { ArrowIconLeft, Button, EyeIcon, Input, SignUpImg } from "@/components";
import { useSignUp } from "@/hook/authHook/useSignUp";

export default function SignUp() {
  const { handleSubmit, onSubmit, register, errors } = useSignUp();
  return (
    <div className=" hidden lg:flex items-start h-screen">
      <div className="bg-signUpbgColor h-screen w-1/2">
        <SignUpImg />
      </div>
      <div className="w-1/2 flex flex-col ml-13.25">
      <div className="flex items-center gap-2 mt-11 mb-8">
        <ArrowIconLeft />
        <p className="text-sm text-gray500 font-family-inter font-medium">Back</p>
      </div>
        <h1 className="text-3xl font-extrabold font-family-raleway text-black mb-10 pl-7.25">
          Create account
        </h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          action=""
          className="flex flex-col items-start  max-w-106.5 gap-6 pl-7.25"
        >
          <Input
            register={register("name")}
            label="Username"
            placeholder="Your username"
            type="text"
            error={errors.name}
          />
          <Input
            register={register("email")}
            label="Email"
            placeholder="Example@gmail.com"
            type="email"
            error={errors.email}
          />
          <Input
            register={register("password")}
            label="Create Password"
            placeholder="must be 3 characters"
            type="password"
            rightIcon={EyeIcon}
            error={errors.password}
          />
          <Input
            register={register("confirmPassword")}
            label="Confirm password"
            placeholder="must be 3 characters"
            type="password"
            rightIcon={EyeIcon}
            error={errors.confirmPassword}
          />
          <Button
            type="submit"
            text="Register"
            className="w-full bg-black text-white text-lg font-family-inter font-semibold py-3.5 rounded-[0.625rem]"
          />
        </form>
        <h3 className="mt-9.5 pl-7.25">
          Already have an account?{" "}
          <Link to="/login">
            <span className="text-purple">Log in</span>
          </Link>
        </h3>
      </div>
    </div>
  );
}
