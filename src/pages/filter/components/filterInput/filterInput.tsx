import { SearchIcon } from "@/components";
import type { FilterInputType } from "./filterInputType";

export default function FilterInput({ value, onChange }: FilterInputType) {
  return (
    <div className="py-6 px-5 flex items-center gap-2 border-b border-gray300">
      <SearchIcon />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search"
        className="outline-none w-full"
      />
    </div>
  );
}
