import { Button, CustomCheckbox, EyeIcon, Input } from "@/components";
import { ROUTES } from "@/config";
import { useLogin } from "@/hook";
import type { FieldError } from "react-hook-form";
import { Link } from "react-router-dom";

export default function LoginForm() {
  const { onSubmit, handleSubmit, register, errors, rememberMe, setRememberMe,} = useLogin();
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-start w-full max-w-106.5 gap-6 lg:pl-7.25"
    >
      <Input
        register={register("email")}
        label="Email"
        placeholder="Example@gmail.com"
        type="email"
        error={errors.email ?? (errors.root as FieldError)}  
      />
      <Input
        register={register("password")}
        label="Create Password"
        placeholder="must be 3 characters"
        type="password"
        rightIcon={EyeIcon}
        error={errors.password ?? (errors.root as FieldError)}
      />
      <div className="flex justify-between w-full">
        <div>
          <div className="flex items-center gap-3">
            <CustomCheckbox
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
              variant="secondary"
            />
            <p className="text-sm font-family-inter font-normal text-gray700">Remember for 30 days</p>
          </div>
        </div>
        <Link to={ROUTES.FORGOTPASSWORD} className="text-sm font-family-inter font-normal text-gray700">Forgot Password?</Link>
      </div>
      <Button
        type="submit"
        text="Log in"
        className="w-full bg-black text-white text-lg font-family-inter font-semibold py-3.5 rounded-[0.625rem]"
      />
    </form>
  );
}
