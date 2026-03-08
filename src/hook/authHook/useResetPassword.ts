import type { TSresetPasswordSchema } from "@/pages/resetPassword/types";
import { resetPasswordRequest } from "@/services/resetPasswordRequest";
import type { ErrorType } from "@/types";
import { resetPasswordSchema } from "@/utils/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ROUTES } from "@/config";

export const useResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError, 
  } = useForm<TSresetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const resetPasswordMutation = useMutation({
    mutationFn: resetPasswordRequest,
    onSuccess: () => {
      reset();
      toast.success("Password reset successfully!");
      navigate(ROUTES.LOGIN);
    },
    onError: (error: AxiosError<ErrorType>) => {
      const message = error.response?.data.message || "Something went wrong";
      toast.error(message);
      setError("root", { message });
    },
  });

  const onSubmit = (data: TSresetPasswordSchema) => {
    resetPasswordMutation.mutate({
      password: data.password,
      confirmPassword: data.confirmPassword,
      token: token || "",
      email: email || "",
    });
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
  };
};