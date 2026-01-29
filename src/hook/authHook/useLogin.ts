import type { TSLoginSchema } from "@/pages/login/types";
import { loginSchema } from "@/utils/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import type { AxiosError, AxiosResponse } from "axios";
import type { ErrorType, LoginResponseType } from "@/types";
import { toast } from "react-toastify";
import { loginRequest } from "@/services/loginRequest";
import { useNavigate } from "react-router-dom";
import { ROUTES, STORAGE_KEYS } from "@/config";

export const useLogin = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSLoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useMutation({
    mutationFn: loginRequest,
    onSuccess: (response: AxiosResponse<LoginResponseType>) => {
      reset();
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.data.token);
      toast.success(response.data.message || "Login successful!");
      navigate(ROUTES.HOME);
    },
    onError: (error: AxiosError<ErrorType>) => {
      toast.error(error.response?.data.message || "Something went wrong");
    },
  });

  const onSubmit = (data: TSLoginSchema) => {
    loginMutation.mutate(data);
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    isLoading: loginMutation.isPending,
    isError: loginMutation.isError,
    error: loginMutation.error,
  };
};
