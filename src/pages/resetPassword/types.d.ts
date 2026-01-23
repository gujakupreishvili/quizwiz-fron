import type { resetPasswordSchema } from "@/utils/validation";
import type z from "zod";

export type TSresetPasswordSchema = z.infer<typeof resetPasswordSchema>;