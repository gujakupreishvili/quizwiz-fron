
import type { TSsignUpSchema } from "@/pages/signUp/types";
import { signUpRequest } from "@/services/signUpRequest";
import type { ErrorType } from "@/types";
import { signUpSchema } from "@/utils/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export const useSignUp = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError, 
  } = useForm<TSsignUpSchema>({
    resolver: zodResolver(signUpSchema),
  });
  const SignUpMutation = useMutation({
    mutationFn:signUpRequest,
    onSuccess: () => {
      reset()
      toast.success("Please check your email, then log in.");
    },
    onError: (error: AxiosError<ErrorType>) => {
      const message = error.response?.data.message || "Something went wrong";
      toast.error(message);
      setError("root", { message });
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