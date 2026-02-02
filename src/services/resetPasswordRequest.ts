import { axiosInstance } from "@/lib/axiosInstance";
import type { TSresetPasswordSchema } from "@/pages/resetPassword/types";
import type { AxiosResponse } from "axios";

export const resetPasswordRequest = (
  data: TSresetPasswordSchema
): Promise<AxiosResponse> => {
  return axiosInstance.post("/api/reset-password", {
    password: data.password,
    password_confirmation: data.confirmPassword,
    token: data.token,
    email: data.email,
  });
};