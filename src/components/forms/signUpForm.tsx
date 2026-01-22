import { Button, EyeIcon, Input } from "@/components";
import { useSignUp } from "@/hook";

export default function SignUpForm() {
  const { handleSubmit, onSubmit, register, errors } = useSignUp();
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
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
  );
}
