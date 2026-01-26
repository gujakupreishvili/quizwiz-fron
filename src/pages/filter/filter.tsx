import { useFilter } from "@/hook/filterHook";
import FilterHeader from "./filterHeader";
import FilterInput from "./filterInput";

import {
  FilterButton,
  FilterCategories,
  FilterLevels,
  FilterSort,
  // FilterToggle,
} from "@/components";
import { useState } from "react";

export default function Filter() {
  const [sort, setSort] = useState(false);
  const {
    filters,
    toggleFilter,
    hasChanges,
    applyFilters,
    clearAll,
    setStringFilter,
  } = useFilter();

  return (
    <div>
      <FilterHeader clearAll={clearAll} />
      <FilterInput />
      <div className="w-full flex  justify-center">
        <div className="w-[95%] rounded-3xl bg-gray300 h-12 mt-8 mb-11 flex justify-between ">
          <div
            onClick={() => setSort(false)}
            className={`${
              !sort
                ? "w-[56%] bg-white rounded-3xl border border-gray300"
                : "w-[45%]"
            } h-12 flex justify-center items-center`}
          >
            <p
              className={`${
                !sort ? "text-purple" : "text-gray500"
              } text-sm font-semibold font-family-inter`}
            >
              Filter
            </p>
          </div>
          <div
            onClick={() => setSort(true)}
            className={`${
              sort
                ? "w-[56%] bg-white rounded-3xl border border-gray300"
                : "w-[45%]"
            } flex items-center justify-center`}
          >
            <p
              className={`${
                sort ? "text-purple" : "text-gray500"
              } text-sm font-family-inter font-semibold`}
            >
              Sorting
            </p>
          </div>
        </div>
      </div>
      {sort ? (
        <FilterSort
          value={(filters.sort as string) || ""}
          onChange={(value) => setStringFilter("sort", value)}
        />
      ) : (
        <>
          {/* i will add this component after setting the token.*/}
          {/* <FilterToggle
            filters={{
              my_quizzes: filters.my_quizzes as boolean,
              not_completed: filters.not_completed as boolean,
            }}
            toggleBooleanFilter={toggleFilter}
          /> */}
          <FilterLevels
            selectedLevels={filters.levels as number[]}
            onToggle={(id) => toggleFilter("levels", id)}
          />
          <FilterCategories
            selectedCategories={filters.categories as number[]}
            onToggle={(id) => toggleFilter("categories", id)}
          />
        </>
      )}
      {hasChanges && <FilterButton onApply={applyFilters} onClear={clearAll} />}
    </div>
  );
}
