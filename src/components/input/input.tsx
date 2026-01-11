import { useState } from "react";

type InputProps = {
  label?: string;
  type?: string;
  className?: string;
  placeholder?: string;
  rightIcon?: string;
};

export default function Input({
  label,
  type = "text",
  className = "",
  rightIcon,
  placeholder,
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  console.log(showPassword);
  const inputType =
    type === "password" && rightIcon
      ? showPassword
        ? "text"
        : "password"
      : type;
  return (
    <label className="flex flex-col gap-1 text-sm w-full">
      {label && <span className="text-[#344054] text-[14px] font-family-inter font-normal">{label}</span>}

      <div className="relative">
        <input
          type={inputType}
          placeholder={placeholder}
          className={`w-full border border-[#D0D5DD] rounded-[10px] px-3 py-4 pr-10 ${className} focus:border-[#BCC7FF] focus:border-[3px] focus:outline-none placeholder:text-[#667085] placeholder:font-family-inter placeholder:font-normal `}
        />

        {rightIcon && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <img src={rightIcon} alt="icon" className="w-4 h-4" />
          </button>
        )}
      </div>
    </label>
  );
}
