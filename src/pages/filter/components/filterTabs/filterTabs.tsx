import type { FilterTabsType } from "./filterTabsType";

export default function FilterTabs({
  isFilter,
  isSort,
  onFilter,
  onSort,
}: FilterTabsType) {
  return (
    <div className="w-full flex justify-center">
      <div className="w-[95%] rounded-3xl bg-gray300 h-12 mt-8 mb-11 flex justify-between">
        <button
          type="button"
          onClick={onFilter}
          className={`h-12 flex justify-center items-center ${
            isFilter
              ? "w-[56%] bg-white rounded-3xl border border-gray300"
              : "w-[45%]"
          }`}
        >
          <p
            className={`text-sm font-family-inter font-semibold ${
              isFilter ? "text-purple" : "text-gray500"
            }`}
          >
            Filter
          </p>
        </button>
        <button
          type="button"
          onClick={onSort}
          className={`h-12 flex justify-center items-center ${
            isSort
              ? "w-[56%] bg-white rounded-3xl border border-gray300"
              : "w-[45%]"
          }`}
        >
          <p
            className={`text-sm font-family-inter font-semibold ${
              isSort ? "text-purple" : "text-gray500"
            }`}
          >
            Sorting
          </p>
        </button>
      </div>
    </div>
  );
}
