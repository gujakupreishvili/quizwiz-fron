import { Button, EyeIcon, Input } from "@/components";
import { useLogin } from "@/hook";
import { CustomCheckbox } from "../customCheckbox/customCheckbox";
import { useState } from "react";

export default function LoginForm() {
  const [rememberMe, setRememberMe] = useState(false);
  const { onSubmit, handleSubmit, register, errors } = useLogin();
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
        <div>
          <div className="flex items-center gap-3">
            <CustomCheckbox
              checked={rememberMe}
              onChange={() => setRememberMe(!rememberMe)}
              variant="secondary"
            />
            <p>Remember for 30 days</p>
          </div>
        </div>
        <p>Forgot Password?</p>
      </div>
      <Button
        type="submit"
        text="Log in"
        className="w-full bg-black text-white text-lg font-family-inter font-semibold py-3.5 rounded-[0.625rem]"
      />
    </form>
  );
}
