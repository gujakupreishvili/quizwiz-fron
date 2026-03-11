import { useRef, useState } from "react";
import { SearchIcon, CancleIcon, Button } from "@/components";
import type { searchInputprops } from "./searchInputtype";

export default function SearchInput({ searchText, setSearchText, onFocus, onBlur }: searchInputprops) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const isExpanded = isFocused || !!searchText;

  return (
    <div
      className={`flex items-center transition-all duration-400 ${
        isExpanded
          ? "rounded-xl border border-gray300 shadow-md lg:w-64 w-full overflow-hidden"
          : "lg:w-23 w-20"
      }`}
    >
      <div className={`flex items-center gap-2 flex-1 px-3 py-1.5 ${isExpanded ? "bg-gray100/60" : ""}`}>
        <SearchIcon />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search"
          className="outline-none bg-transparent w-full"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onFocus={() => { setIsFocused(true); onFocus?.(); }}
          onBlur={() => { setIsFocused(false); onBlur?.(); }}
        />
      </div>

      {isExpanded && (
        <div className="flex items-center justify-center border-l border-gray300 bg-white px-3 py-1.5 self-stretch">
          <Button
            type="button"
            icon={CancleIcon}
            className="cursor-pointer shrink-0"
            onClick={() => {
              setSearchText("");
              inputRef.current?.blur();
            }}
          />
        </div>
      )}
    </div>
  );
}