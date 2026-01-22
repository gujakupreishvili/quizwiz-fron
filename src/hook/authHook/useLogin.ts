import { axiosInstance } from "@/lib/axiosInstance";
import type { TSLoginSchema } from "@/pages/login/types";
import { loginSchema } from "@/utils/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import type { AxiosError } from "axios";
import type { ErrorType } from "@/types";
import { toast } from "react-toastify";



export const UseLogin = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSLoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useMutation({
    mutationFn: async (data: TSLoginSchema) => {
      const res = await axiosInstance.post("/login", data);
      return res.data;
    },
    onSuccess: () => {
      reset();
      toast.success("Login successful!");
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
