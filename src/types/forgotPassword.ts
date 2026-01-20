import type z from "zod";
import { forogotPasswordSchema } from "../utils/validation/forgotPasswordValidationSchema";

export type TSforgotPasswordSchema = z.infer<typeof forogotPasswordSchema>;