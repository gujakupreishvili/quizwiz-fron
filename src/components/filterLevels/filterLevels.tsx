import type { LevelsType } from "@/types";
import type { FilterLevelsProps } from "./filterLevelsType";
import { useFilteredLevels } from "@/hook/filterHook";

export default function FilterLevels({
  selectedLevels,
  onToggle,
  searchText = "",
}: FilterLevelsProps) {
  const { levels, isEmpty } = useFilteredLevels(searchText);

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
        {levels.map((level: LevelsType) => {
          const isSelected = selectedLevels.includes(level.id);

          return (
            <div
              key={level.id}
              onClick={() => onToggle(level.id)}
              style={{
                backgroundColor: `${level.color }33`, 
              }}
              className={`px-5 py-3 lg:py-2 rounded-2xl cursor-pointer transition-opacity ${
                isSelected ? "opacity-100 " : "opacity-60"
              }`}
            >
              <p 
              style={{ color: level.color }}
              className="text-sm font-family-inter font-medium">
                {level.name}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
