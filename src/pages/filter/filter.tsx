import { useFilter, useFilterInput } from "@/hook/filterHook";
import FilterHeader from "./components/filterHeader/filterHeader";
import FilterInput from "./components/filterInput/filterInput";
import {
  FilterButton,
  FilterCategories,
  FilterLevels,
  FilterSort,
  FilterToggle,
} from "@/components";
import { useFilterTabs } from "./useFilterTab";
import FilterTabs from "./components/filterTabs/filterTabs";

export default function Filter() {
  const tabs = useFilterTabs();
  const {
    filters,
    toggleFilter,
    hasChanges,
    applyFilters,
    clearAll,
    setStringFilter,
    isLoggedIn,
  } = useFilter();
  const { searchText, setSearchText } = useFilterInput();

  return (
    <div>
      <FilterHeader clearAll={clearAll} />
      <FilterInput value={searchText} onChange={setSearchText} />

      <FilterTabs
        isFilter={tabs.isFilter}
        isSort={tabs.isSort}
        onFilter={tabs.showFilter}
        onSort={tabs.showSort}
      />
      {tabs.isSort ? (
        <FilterSort
          value={(filters.sort as string) || ""}
          onChange={(value) => setStringFilter("sort", value)}
        />
      ) : (
        <>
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
        </>
      )}
      {hasChanges && <FilterButton onApply={applyFilters} onClear={clearAll} />}
    </div>
  );
}
