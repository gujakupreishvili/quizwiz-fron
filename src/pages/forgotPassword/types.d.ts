import type { forogotPasswordSchema } from "@/utils/validation";
import type z from "zod";

export type TSforgotPasswordSchema = z.infer<typeof forogotPasswordSchema>;
