import {
  ArrowDownIcon,
  ArrowUpIcon,
  SortignDownIcon,
  SortingUpIcon,
  type FilterSortType,
} from "@/components";

export default function FilterSort({ value, onChange }: FilterSortType) {
  const isActive = (v: string) => value === v;

  return (
    <div className="flex flex-col gap-6 px-5 pt-7">
      <div
        onClick={() => onChange("a-z")}
        className={`flex items-center gap-4 cursor-pointer ${
          isActive("a-z") ? "opacity-100" : "opacity-50"
        }`}
      >
        <ArrowUpIcon />
        <p className="text-darkSlate font-semibold font-family-inter">A-Z</p>
      </div>
      <div
        onClick={() => onChange("z-a")}
        className={`flex items-center gap-4 cursor-pointer ${
          isActive("z-a") ? "opacity-100" : "opacity-50"
        }`}
      >
        <ArrowDownIcon />
        <p className="text-darkSlate font-semibold font-family-inter">Z-A</p>
      </div>

      <div
        onClick={() => onChange("newest")}
        className={`flex items-center gap-4 cursor-pointer ${
          isActive("newest") ? "opacity-100" : "opacity-50"
        }`}
      >
        <SortingUpIcon />
        <p className="text-darkSlate font-semibold font-family-inter">Newest</p>
      </div>

      <div
        onClick={() => onChange("oldest")}
        className={`flex items-center gap-4 cursor-pointer ${
          isActive("oldest") ? "opacity-100" : "opacity-50"
        }`}
      >
        <SortignDownIcon />
        <p className="text-darkSlate font-semibold font-family-inter">Oldest</p>
      </div>
    </div>
  );
}
