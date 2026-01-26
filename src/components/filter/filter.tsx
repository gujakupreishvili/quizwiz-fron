import { SettingsIcon } from "@/components";
import { useWindowCheck } from "./useWindowCheck";

export default function Filter() {
  const { handleClick } = useWindowCheck();
  return (
    <div
      className="flex items-center mt-5 lg:mt-3  justify-center gap-2 border border-gray300 w-21 rounded-[0.625rem] h-10"
      onClick={handleClick}
    >
      <SettingsIcon />
      <p className="text-gray500 font-family-inter font-normal text-sm">
        Filter
      </p>
    </div>
  );
}
