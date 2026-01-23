import type { signUpSchema } from "@/utils/validation";
import type z from "zod";

export type TSsignUpSchema = z.infer<typeof signUpSchema>;