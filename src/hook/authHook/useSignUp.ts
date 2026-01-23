import { ROUTES } from "@/config";
import type { TSsignUpSchema } from "@/pages/signUp/types";
import { signUpRequest } from "@/services/signUpRequest";
import type { ErrorType } from "@/types";
import { signUpSchema } from "@/utils/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const useSignUp = () => {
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
    mutationFn:signUpRequest,
    onSuccess: () => {
      reset()
      toast.success("SignUp Success");
      navigate(ROUTES.LOGIN)
    },
    onError: (error: AxiosError<ErrorType>) => {
      toast.error(error.response?.data.message || "Something went wrong");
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