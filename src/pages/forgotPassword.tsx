import { useForm } from "react-hook-form";
import Input from "../components/input/input";
import { forogotPasswordSchema } from "../utils/validation/forgotPasswordValidationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import type z from "zod";
import { ForgotPasswordImg } from "@/components";
type TSforgotPasswordSchema = z.infer<typeof forogotPasswordSchema>;
export default function ForgotPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSforgotPasswordSchema>({
    resolver: zodResolver(forogotPasswordSchema),
  });

  const onSubmit = async (data: TSforgotPasswordSchema) => {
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
            Forgot password?
          </h1>
          <p>
            Don’t worry! It happens. Please enter the email associated with your
            account.
          </p>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          action=""
          className="flex flex-col items-start  max-w-106.5 gap-6"
        >
          <Input
            register={register("email")}
            label="Email address"
            placeholder="enter your email address"
            type="email"
            error={errors.email}
          />
          <button>send</button>
        </form>
      </div>
    </div>
  );
}
