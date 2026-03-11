import {
  Button,
  FilterButton,
  FilterCategories,
  FilterInput,
  FilterLevels,
  FilterSort,
  FilterToggle,
  WhiteSettingIcon,
} from "@/components";
import { useFilterModalManager } from "./useFilterModalManager";
import type { filterModalProps } from "./filterModalType";

export default function FilterModal({ onClose }: filterModalProps) {
  const {
    filters,
    toggleFilter,
    hasChanges,
    applyFilters,
    clearAll,
    setStringFilter,
    searchText,
    setSearchText,
    isLoggedIn,
    hasActiveFilters
  } = useFilterModalManager();
  return (
    <div className=" hidden lg:flex flex-col absolute right-25 top-17 z-30 w-[70%] bg-white border border-black rounded-xl p-4  ">
      <div className="pb-4 bg-lightGray w-full rounded-xl py-4 pl-4 pr-7 flex items-center gap-4">
        <Button
          icon={WhiteSettingIcon}
          type="button"
          text="Filter"
          className="bg-black border border-gray500 text-white text-sm  font-family-inter font-normal rounded-lg px-3 py-2 flex items-center gap-2"
        />
        <FilterInput value={searchText} onChange={setSearchText} />
        {(hasChanges || hasActiveFilters) && (
          <FilterButton
            onApply={() => {
              applyFilters();
              onClose();
            }}
            onClear={() => {
              clearAll();
              onClose();
            }}
            hasChanges={hasChanges}
          />
        )}
      </div>
      <div className="flex  w-full gap-3">
        <div className="w-[65%] border border-gray300 rounded-lg">
          {isLoggedIn && (
            <FilterToggle
              filters={{
                my_quizzes: filters.my_quizzes as boolean,
                not_completed: filters.not_completed as boolean,
              }}
              toggleBooleanFilter={toggleFilter}
            />
          )}
          <FilterLevels
            selectedLevels={filters.levels as number[]}
            onToggle={(id) => toggleFilter("levels", id)}
            searchText={searchText}
          />
          <FilterCategories
            selectedCategories={filters.categories as number[]}
            onToggle={(id) => toggleFilter("categories", id)}
            searchText={searchText}
          />
        </div>
        <div className="w-[40%] border-gray300 border rounded-lg">
          <FilterSort
            value={(filters.sort as string) || ""}
            onChange={(value) => setStringFilter("sort", value)}
          />
        </div>
      </div>
    </div>
  );
}
