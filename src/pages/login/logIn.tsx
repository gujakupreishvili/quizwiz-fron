import { Link } from "react-router-dom";
import { ArrowIconLeft, Button, EyeIcon, Input, LoginImg } from "@/components";
import handShake from "@/assets/handShake.png";
import { UseLogin } from "@/hook";

export default function Login() {
  const { onSubmit, handleSubmit,  register, errors } = UseLogin();

  return (
    <div className="hidden lg:flex items-start h-screen">
      <div className="bg-yellow100 h-screen w-1/2 flex items-center justify-center">
        <LoginImg />
      </div>
      <div className="w-1/2 flex flex-col ml-13.25">
      <div className="flex items-center gap-2 mt-11 mb-15">
        <ArrowIconLeft />
        <p className="text-sm text-gray500 font-family-inter font-medium">Back</p>
      </div>
        <div className="flex items-center mb-10 gap-2 pl-7.25">
          <h1 className="text-3xl font-extrabold font-family-raleway text-black">
            Hi, Welcome!
          </h1>
          <img src={handShake} className="w-7.5 h-7.5" alt="" />
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col items-start max-w-106.5 gap-6 pl-7.25"
        >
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
          <div className="flex justify-between w-full">
            <p>Remember for 30 days</p>
            <p>Forgot Password?</p>
          </div>
          <Button type="submit"  text="Log in"  className="w-full bg-black text-white text-lg font-family-inter font-semibold py-3.5 rounded-[0.625rem]"/>
        </form>
        <h3 className="mt-9.5 pl-7.25">
          Already have an account?
          <Link to="/signUp">
            <span className="text-purple">Sign up</span>
          </Link>
        </h3>
      </div>
    </div>
  );
}
