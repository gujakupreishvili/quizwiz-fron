import { Link } from "react-router-dom";
import Input from "../components/input/input";
import { useForm } from "react-hook-form";
import { signUpSchema } from "../utils/validation/signUpValidationSchemat";
import { zodResolver } from "@hookform/resolvers/zod";
import type z from "zod";
type TSsignUpSchema = z.infer<typeof signUpSchema>;

export default function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSsignUpSchema>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = (data: TSsignUpSchema) => {
    console.log("Form submitted successfully:", data);
    reset();
  };

  return (
    <div className=" hidden lg:flex items-center h-screen">
      <div className="bg-[#EAFAFE80] h-screen w-1/2">
        <img src="/signUpImg.svg" alt="" />
      </div>
      <div className="w-1/2 flex flex-col ml-13.25">
        <p>back</p>
        <h1 className="text-[30px] font-extrabold font-family-raleway text-black mb-10">
          Create account
        </h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          action=""
          className="flex flex-col items-start  max-w-106.5 gap-6"
        >
          <Input
            register={register("userName")}
            label="Username"
            placeholder="Your username"
            type="text"
            error={errors.userName}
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
            rightIcon={"/eyeIcon.svg"}
            error={errors.password}
          />
          <Input
            register={register("confirmPassword")}
            label="Confirm password"
            placeholder="must be 3 characters"
            type="password"
            rightIcon={"/eyeIcon.svg"}
            error={errors.confirmPassword}
          />
          <button>Sig up</button>
        </form>
        <h3 className="mt-9.5">
          Already have an account?{" "}
          <Link to="/login">
            <span className="text-[#4B69FD]">Log in</span>
          </Link>
        </h3>
      </div>
    </div>
  );
}
