import { SettingsIcon } from "@/components";


interface FilterProps {
  click: () => void;
}

export default function Filter({ click }: FilterProps) {

  return (
    <div>

    <div
      className="flex items-center mt-5 lg:mt-3  justify-center gap-2 border border-gray300 w-21 rounded-[0.625rem] h-10"
      onClick={click}
    >
      <SettingsIcon />
      <p className="text-gray500 font-family-inter font-normal text-sm">
        Filter
      </p>
    </div>
    </div>
  );
}
