import type { CategoriesType } from "@/components/categories/categoriesType";
import { useAllCategories } from "@/hook";
import type { FilterCategoriesProps } from "./filterType";

export default function FilterCategories({
  selectedCategories,
  onToggle,
}: FilterCategoriesProps) {
  const { data } = useAllCategories();

  return (
    <div className="px-5 lg:pb-4">
      <h3 className="mt-5 mb-4 text-sm font-semibold text-gray900">
        Categories
      </h3>

      <div className="flex flex-wrap gap-2">
        {data?.data.map((category: CategoriesType) => {
          const isActive = selectedCategories.includes(category.id);

          return (
            <button
              key={category.id}
              onClick={() => onToggle(category.id)}
              className={`px-4 py-2 rounded-2xl text-sm
                ${isActive ? "bg-black text-white" : " text-gray700"}
              `}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
