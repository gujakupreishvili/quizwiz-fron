import { axiosInstance } from "@/lib/axiosInstance";
import type { ErrorType, TSforgotPasswordSchema } from "@/types";
import { forogotPasswordSchema } from "@/utils/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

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
      toast.success("send link Success");
    },
    onError: (error: AxiosError<ErrorType>) => {
      toast.error(error.response?.data.message || "Something went wrong");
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
