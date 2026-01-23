import type { loginSchema } from "@/utils/validation";
import type z from "zod";


export type TSLoginSchema = z.infer<typeof loginSchema>;