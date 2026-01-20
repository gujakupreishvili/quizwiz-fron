import { Link } from "react-router-dom";
import Input from "../components/input/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../utils/validation/loginValidationSchema";
import type z from "zod";
import { axiosInstance } from "../lib/axiosInstance";
import { useMutation } from "@tanstack/react-query";
import { EyeIcon,  LoginImg } from "@/components";
import handShake from "@/assets/handShake.png"

type TSLoginSchema = z.infer<typeof loginSchema>;

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSLoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useMutation({
    mutationFn: async (data: TSLoginSchema) => {
      const res = await axiosInstance.post("/login", data);
      return res.data;
    },
    onSuccess: () => {
      reset();
      console.log("login succes")
    },
    onError: (error:any) => {
      console.log("Login error:", error.response?.data);
    },
  });

  const onSubmit = async (data: TSLoginSchema) => {
    loginMutation.mutate(data);
    reset();
  };

  const onError = (errors: any) => {
    console.log("Form validation failed:", errors);
  };

  return (
    <div className="hidden lg:flex items-center h-screen">
      <div className="bg-yellow100 h-screen w-1/2 flex items-center justify-center">
      <LoginImg />
      </div>
      <div className="w-1/2 flex flex-col ml-13.25">
        <p>back</p>
        <div className="flex items-center mb-10 gap-2">
          <h1 className="text-3xl font-extrabold font-family-raleway text-black">
            Hi, Welcome!
          </h1>
          {/* <HandIcon /> */}
          <img src={handShake} className="w-7.5 h-7.5" alt="" />
        </div>
        <form
          onSubmit={handleSubmit(onSubmit, onError)}
          className="flex flex-col items-start max-w-106.5 gap-6"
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
          <button type="submit">login</button>
        </form>
        <h3 className="mt-9.5">
          Already have an account?
          <Link to="/signUp">
            <span className="text-purple">Sign up</span>
          </Link>
        </h3>
      </div>
    </div>
  );
}