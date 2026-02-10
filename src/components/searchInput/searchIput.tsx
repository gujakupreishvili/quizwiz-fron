import { useRef } from "react";
import { SearchIcon, CancleIcon, Button } from "@/components";
import type { searchInputprops } from "./searchInputtype";


export default function SearchInput({ searchText, setSearchText }: searchInputprops) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className={`flex items-center gap-2 transition-all ${
        searchText
          ? "border border-gray300 rounded-lg px-3 py-1.5 shadow-md lg:w-64 w-40"
          : "lg:w-auto w-20"
      }`}
    >
      <SearchIcon />
      <input
        ref={inputRef}
        type="text"
        placeholder="Search"
        className="outline-none bg-transparent w-full"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
        onFocus={(e) => {
          e.target.parentElement?.classList.add(
            "border",
            "border-gray300",
            "rounded-lg",
            "px-3",
            "py-1.5",
            "shadow-md",
            "lg:w-64",
            "w-40"
          );
        }}
        onBlur={(e) => {
          if (!searchText) {
            e.target.parentElement?.classList.remove(
              "border",
              "border-gray300",
              "rounded-lg",
              "px-3",
              "py-1.5",
              "shadow-md",
              "lg:w-64",
              "w-40"
            );
          }
        }}
      />
      {searchText && (
        <Button
          type="button"
          icon={CancleIcon}
          className="cursor-pointer shrink-0"
          onClick={() => {
            setSearchText("");
            inputRef.current?.blur();
          }}
        />
      )}
    </div>
  );
}