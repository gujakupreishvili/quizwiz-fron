import { useState } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { AlertIcon, Button } from "@/components";

type InputProps = {
  label?: string;
  type?: string;
  className?: string;
  placeholder?: string;
  rightIcon?: React.ElementType | undefined;
  register: UseFormRegisterReturn;
  error?: FieldError;
};

export default function Input({
  label,
  type = "text",
  className = "",
  rightIcon,
  placeholder,
  register,
  error,
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const inputType =
    type === "password" && rightIcon
      ? showPassword
        ? "text"
        : "password"
      : type;

  return (
    <label className="flex flex-col gap-1 text-sm w-full">
      {label && (
        <span className="text-gray700 text-[14px] font-family-inter font-normal">
          {label}
        </span>
      )}

      <div className="relative">
        <input
          type={inputType}
          placeholder={placeholder}
          {...register}
          className={`w-full border ${
            error ? "border-red300" : "border-gray300"
          } rounded-[10px] px-3 py-4 pr-10 ${className} focus:border-indigo focus:border-[3px] focus:outline-none placeholder:text-gray500 placeholder:font-family-inter placeholder:font-normal`}
        />

        {rightIcon &&
          (error ? (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <AlertIcon />
            </div>
          ) : (
            <Button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
              icon={rightIcon}
            />
          ))}
      </div>

      {error && (
        <span className="text-red500 text-xs mt-1">{error.message}</span>
      )}
    </label>
  );
}
