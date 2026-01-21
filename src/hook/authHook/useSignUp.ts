import { axiosInstance } from "@/lib/axiosInstance";
import type { TSsignUpSchema } from "@/pages/signUp/types";
import type { ErrorType } from "@/types";
import { signUpSchema } from "@/utils/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export const UseSignUp = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSsignUpSchema>({
    resolver: zodResolver(signUpSchema),
  });
  const navigate =useNavigate()
  const SignUpMutation = useMutation({
    mutationFn: async (data: TSsignUpSchema) => {
      const res = await axiosInstance.post("/register", data);
      return res.data
    },
    onSuccess: () => {
      reset()
      navigate('/login')
      console.log("SignUp Success")
    },
    onError: (error: AxiosError<ErrorType>) => {
      console.log("signUp Error:", error.response?.data.message)
    }
  })

  const onSubmit = (data: TSsignUpSchema) => {
    SignUpMutation.mutate(data)
  };

  return{
    register,
    handleSubmit,
    errors,
    onSubmit,

  }
}