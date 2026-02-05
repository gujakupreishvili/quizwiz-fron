import type { FilterToogleProps } from "./filterToggleType";

export default function FilterToggle({
  filters,
  toggleBooleanFilter,
}: FilterToogleProps) {
  return (
    <div className="flex flex-col px-5 gap-8 lg:gap-4 border-b border-gray300 lg:px-0 lg:mx-4">
      <p className="hidden lg:flex text-purple  font-family-inter font-semibold text-sm pt-4">
        Filter by
      </p>
      <div className="flex items-center gap-3">
        <h3 className="font-family-inter font-medium text-gray900 text-sm">
          My quizzes
        </h3>
        <input
          type="checkbox"
          checked={filters.my_quizzes}
          onChange={() => toggleBooleanFilter("my_quizzes")}
          className="w-4 h-4 accent-black cursor-pointer"
        />
      </div>

      <div className="flex items-center gap-3 pb-5">
        <h3 className="font-family-inter font-medium text-gray900 text-sm">
          Not completed
        </h3>
        <input
          type="checkbox"
          checked={filters.not_completed}
          onChange={() => toggleBooleanFilter("not_completed")}
          className="w-4 h-4 accent-black cursor-pointer"
        />
      </div>
    </div>
  );
}
