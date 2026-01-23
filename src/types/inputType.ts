import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

export type InputType = {
  label?: string;
  type?: string;
  className?: string;
  placeholder?: string;
  rightIcon?: React.ElementType | undefined;
  register: UseFormRegisterReturn;
  error?: FieldError;
}