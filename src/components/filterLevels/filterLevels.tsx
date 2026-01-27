import { useAllLevels } from "@/hook/quizHook/useAllLevels";
import type { LevelsType } from "@/types";
import type { FilterLevelsProps } from "./filterLevelsType";
import { useSearchFilter } from "@/hook/filterHook";

export default function FilterLevels({
  selectedLevels,
  onToggle,
  searchText = "",
}: FilterLevelsProps) {
  const { data } = useAllLevels();
  const { filteredItems: filteredLevels, isEmpty } =
    useSearchFilter<LevelsType>(data?.data, searchText);

  if (isEmpty) {
    return (
      <div className="px-5 py-3 text-sm text-center text-gray500">
        No Levels found for "{searchText}"
      </div>
    );
  }

  return (
    <div className="px-5 border-b border-gray300 lg:px-0 lg:mx-4">
      <h3 className="mt-5 mb-4 text-sm font-family-inter font-semibold text-gray900">
        levels
      </h3>
      <div className="flex flex-wrap gap-2 pb-5">
        {filteredLevels.map((level: LevelsType) => {
          const isSelected = selectedLevels.includes(level.id);

          return (
            <div
              key={level.id}
              onClick={() => onToggle(level.id)}
              style={{ backgroundColor: level.color }}
              className={`px-5 py-3 lg:py-2 rounded-2xl cursor-pointer transition-opacity ${
                isSelected ? "opacity-100 border border-gray300" : "opacity-50"
              }`}
            >
              <p className="text-sm font-family-inter font-medium">
                {level.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
