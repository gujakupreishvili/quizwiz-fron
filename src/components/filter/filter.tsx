import { SettingsIcon } from "@/components";
import { useFilterCount } from "./useFilterCount";

interface FilterProps {
  click: () => void;
}

export default function Filter({ click }: FilterProps) {
  const { count } = useFilterCount();
  console.log(count);
  return (
    <div>
      <div
        className={`flex items-center mt-5 lg:mt-3  justify-center gap-2 border ${
          count > 0 ? "border-black" : "border-gray300 "
        } w-21 rounded-[0.625rem] h-10 relative`}
        onClick={click}
      >
        <SettingsIcon />
        <p
          className={`${
            count > 0 ? "text-black " : "text-gray500 "
          }font-family-inter font-normal text-sm`}
        >
          Filter
        </p>
        {count > 0 && (
          <div className="absolute -top-2 -right-2 bg-black text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold font-family-inter shadow-md">
            {count}
          </div>
        )}
      </div>
    </div>
  );
}
