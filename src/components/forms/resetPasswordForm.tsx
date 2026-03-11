import { Button, EyeIcon, Input } from "@/components";
import { useResetPassword } from "@/hook";
import type { FieldError } from "react-hook-form";

export default function ResetPasswordForm() {
  const { handleSubmit, onSubmit, errors, register } = useResetPassword();
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-start w-full max-w-106.5 gap-6"
    >
      <Input
        register={register("password")}
        label="New Password"
        placeholder="must be 3 characters"
        type="password"
        rightIcon={EyeIcon}
        error={errors.password ?? (errors.root as FieldError)}
      />
      <Input
        register={register("confirmPassword")}
        label="Confrim Password"
        placeholder="repaet password"
        type="password"
        rightIcon={EyeIcon}
        error={errors.confirmPassword ?? (errors.root as FieldError)}
      />
      <Button
        type="submit"
        text="Reset password"
        className="w-full bg-black text-white text-lg font-family-inter font-semibold py-3.5 rounded-[0.625rem]"
      />
    </form>
  );
}
