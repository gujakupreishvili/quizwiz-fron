import { CheckboIcon } from "@/components";
import type { checkboxProps } from "./customCheckboxType";
import { useCheckbox } from "./useCheckbox";

export const CustomCheckbox = ({
  checked,
  onChange,
  variant = "primary",
  name,
}: checkboxProps) => {
  const { handleClick } = useCheckbox(onChange);

  return (
    <div className="relative">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <div
        className={`w-5 h-5 rounded-4xl border-2 flex items-center justify-center transition-colors cursor-pointer ${
          variant === "primary"
            ? checked
              ? "bg-[#4B69FD] border-[#4B69FD]"
              : "border-gray-300 bg-white"
            : checked
            ? "bg-black border-black"
            : "border-gray-300 bg-white"
        }`}
        onClick={handleClick}
      >
        {checked && <CheckboIcon />}
      </div>
    </div>
  );
};
