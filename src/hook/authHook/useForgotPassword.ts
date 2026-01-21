import { axiosInstance } from "@/lib/axiosInstance";
import type { ErrorType, TSforgotPasswordSchema } from "@/types";
import { forogotPasswordSchema } from "@/utils/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";

export const UseForgotPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSforgotPasswordSchema>({
    resolver: zodResolver(forogotPasswordSchema),
  });

  const ForgotPasswordMutation = useMutation({
    mutationFn: async (data: TSforgotPasswordSchema) => {
      const res = await axiosInstance.post("/forgot-password", data);
      return res.data;
    },
    onSuccess: () => {
      reset();
      console.log("send link Success");
    },
    onError: (error: AxiosError<ErrorType>) => {
      console.log("Forgot Password Error:", error.response?.data.message);
    },
  });

  const onSubmit = (data: TSforgotPasswordSchema) => {
    ForgotPasswordMutation.mutate(data);
  };
  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
  };
};
