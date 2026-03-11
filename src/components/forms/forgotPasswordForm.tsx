import { Button, Input } from "@/components";
import { useForgotPassword } from "@/hook";
import type { FieldError } from "react-hook-form";

export default function ForgotPasswordForm() {
  const { handleSubmit, onSubmit, register, errors } = useForgotPassword();
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-start w-full max-w-106.5 gap-6 lg:pl-7.25"
    >
      <Input
        register={register("email")}
        label="Email address"
        placeholder="enter your email address"
        type="email"
        error={errors.email ?? (errors.root as FieldError)}
      />
      <Button
        type="submit"
        text="Send"
        className="w-full bg-black text-white text-lg font-family-inter font-semibold py-3.5 rounded-[0.625rem]"
      />
    </form>
  );
}
