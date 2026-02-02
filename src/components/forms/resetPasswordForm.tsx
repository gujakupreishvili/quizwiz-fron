import { EyeIcon, Input } from "@/components";
import { useResetPassword } from "@/hook";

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
  );
}
