import { useAllLevels } from "@/hook/quizHook/useAllLevels";
import type { LevelsType } from "@/types";

interface LevelsProps {
  selectedLevels: number[];
  onToggle: (id: number) => void;
}

export default function FilterLevels({ selectedLevels, onToggle }: LevelsProps) {
  const { data } = useAllLevels();

  return (
    <div className="px-5 border-b border-gray300 lg:px-0 lg:mx-4">
      <h3 className="mt-5 mb-4 text-sm font-family-inter font-semibold text-gray900">
        levels
      </h3>
      <div className="flex flex-wrap gap-2 pb-5">
        {data?.data.map((level: LevelsType) => {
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