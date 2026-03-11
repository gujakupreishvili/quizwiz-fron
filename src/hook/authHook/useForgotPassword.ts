import type { TSforgotPasswordSchema } from "@/pages/forgotPassword/types";
import { forgotPasswordRequest } from "@/services/forgotPasswordRequest";
import type { ErrorType } from "@/types";
import { forogotPasswordSchema } from "@/utils/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

export const useForgotPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError
  } = useForm<TSforgotPasswordSchema>({
    resolver: zodResolver(forogotPasswordSchema),
  });

  const ForgotPasswordMutation = useMutation({
    mutationFn: forgotPasswordRequest,
    onSuccess: () => {
      reset();
      toast.success("send link Success");
    },
    onError: (error: AxiosError<ErrorType>) => {
      const message = error.response?.data.message || "Something went wrong";
      toast.error(message);
      setError("root", { message });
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
