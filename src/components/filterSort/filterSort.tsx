import {
  ArrowDownIcon,
  ArrowUpIcon,
  BadgeIcon,
  SortignDownIcon,
  SortingUpIcon,
  type FilterSortType,
} from "@/components";

export default function FilterSort({ value, onChange }: FilterSortType) {
  const isActive = (v: string) => value === v;

  return (
    <div className="flex flex-col gap-6 px-5 pt-7 lg:pt-4">
      <p className="hidden lg:flex text-purple font-family-inter font-semibold text-sm">
        Sort by
      </p>
      <div
        onClick={() => onChange("a-z")}
        className={`flex items-center gap-4 cursor-pointer lg:w-full lg:px-3  lg:h-10 lg:rounded-lg   ${
          isActive("a-z") ? "opacity-100 lg:bg-gray200" : "opacity-50"
        }`}
      >
        <ArrowUpIcon />
        <p className="text-darkSlate font-semibold font-family-inter">A-Z</p>
        {isActive("a-z") && (
          <div className="ml-auto hidden lg:flex ">
            <BadgeIcon />
          </div>
        )}
      </div>
      <div
        onClick={() => onChange("z-a")}
        className={`flex items-center gap-4 cursor-pointer lg:w-full lg:px-3 lg:h-10 lg:rounded-lg  ${
          isActive("z-a") ? "opacity-100 lg:bg-gray200" : "opacity-50"
        }`}
      >
        <ArrowDownIcon />
        <p className="text-darkSlate font-semibold font-family-inter">Z-A</p>
        {isActive("z-a") && (
          <div className="ml-auto hidden lg:flex ">
            <BadgeIcon />
          </div>
        )}
      </div>

      <div
        onClick={() => onChange("newest")}
        className={`flex items-center gap-4 cursor-pointer lg:w-full lg:px-3  lg:h-10  lg:rounded-lg   ${
          isActive("newest") ? "opacity-100 lg:bg-gray200" : "opacity-50"
        }`}
      >
        <SortingUpIcon />
        <p className="text-darkSlate font-semibold font-family-inter">Newest</p>
        {isActive("newest") && (
          <div className="ml-auto hidden lg:flex ">
            <BadgeIcon />
          </div>
        )}
      </div>

      <div
        onClick={() => onChange("oldest")}
        className={`flex items-center gap-4 cursor-pointer lg:w-full lg:px-3  lg:h-10 lg:rounded-lg    ${
          isActive("oldest") ? "opacity-100 lg:bg-gray200" : "opacity-50"
        }`}
      >
        <SortignDownIcon />
        <p className="text-darkSlate font-semibold font-family-inter">Oldest</p>
        {isActive("oldest") && (
          <div className="ml-auto hidden lg:flex ">
            <BadgeIcon />
          </div>
        )}
      </div>
    </div>
  );
}
