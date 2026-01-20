import type z from "zod";
import Input from "../components/input/input";
import { resetPasswordSchema } from "../utils/validation/resetPasswordValidationSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, ForgotPasswordImg } from "@/components";
type TSresetPasswordSchem = z.infer<typeof resetPasswordSchema>;
export default function ResetPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSresetPasswordSchem>({
    resolver: zodResolver(resetPasswordSchema),
  });
  const onSubmit = async (data: TSresetPasswordSchem) => {
    console.log("Form submitted successfully:", data);
    reset();
  };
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
