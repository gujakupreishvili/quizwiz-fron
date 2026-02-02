import type { resetPasswordSchema } from "@/utils/validation";
import type z from "zod";

export type TSresetPasswordSchema = {
  password: string;
  confirmPassword: string;
  token?: string;
  email?: string;
  password_confirmation?: string;
};