import { SearchIcon } from "../Icons";
import type { FilterInputProps } from "./filterInputType";

export default function FilterInput({ value, onChange }: FilterInputProps) {
  return (
    <div className="flex items-center w-[63%] bg-white rounded-3xl border border-gray300 py-2 px-6">
      <SearchIcon />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full outline-none px-2 text-gray500 text-sm"
        placeholder="Search"
      />
    </div>
  );
}
