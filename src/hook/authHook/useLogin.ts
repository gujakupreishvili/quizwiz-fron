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
import { useState } from "react";

export const useLogin = () => {
  const navigate = useNavigate();
  const [rememberMe, setRememberMe] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError, 
  } = useForm<TSLoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useMutation({
    mutationFn: loginRequest,
    onSuccess: (response: AxiosResponse<LoginResponseType>) => {
      reset();
      
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.data.token);
      window.dispatchEvent(new Event("authStatusChanged"));
      
      toast.success(response.data.message || "Login successful!");
      navigate(ROUTES.LIST);
    },
    onError: (error: AxiosError<ErrorType>) => {
      const message = error.response?.data.message || "Something went wrong";
      toast.error(message);
      setError("root", { message });
    },
  });

  const onSubmit = (data: TSLoginSchema) => {
    const loginData = {
      ...data,
      remember_me: rememberMe,
    };
    loginMutation.mutate(loginData);
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    isLoading: loginMutation.isPending,
    isError: loginMutation.isError,
    error: loginMutation.error,
    rememberMe,
    setRememberMe,
    setError
  };
};