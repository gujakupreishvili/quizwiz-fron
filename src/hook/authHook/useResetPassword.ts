import { axiosInstance } from "@/lib/axiosInstance";
import type { TSresetPasswordSchema } from "@/pages/resetPassword/types";
import type { ErrorType } from "@/types";
import { resetPasswordSchema } from "@/utils/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export const UseResetPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSresetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
  });
  const ForgotPasswordMutation = useMutation({
    mutationFn: async (data: TSresetPasswordSchema) => {
      const res = await axiosInstance.post("/reset-password", data);
      return res.data;
    },
    onSuccess: () => {
      reset();
      toast.success("Change password Success");
    },
    onError: (error: AxiosError<ErrorType>) => {
      toast.error(error.response?.data.message || "Something went wrong");
    },
  });

  const onSubmit = (data: TSresetPasswordSchema) => {
    ForgotPasswordMutation.mutate(data);
  };
  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
  };
}