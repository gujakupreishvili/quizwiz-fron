import type { CategoriesType } from "@/components/categories/categoriesType";
import type { FilterCategoriesProps } from "./filterType";
import { useFilteredCategories } from "@/hook/filterHook/useFilterCategories";

export default function FilterCategories({
  selectedCategories,
  onToggle,
  searchText,
}: FilterCategoriesProps) {
  const { categories, isEmpty } = useFilteredCategories(searchText);

  if (isEmpty) {
    return (
      <div className="px-5 text-sm text-center text-gray500">
        No categories found for "{searchText}"
      </div>
    );
  }

  return (
    <div className="px-5 lg:pb-4">
      <h3 className="mt-5 mb-4 text-sm font-semibold text-gray900">
        Categories
      </h3>

      <div className="flex flex-wrap gap-2">
        {categories.map((category: CategoriesType) => {
          const isActive = selectedCategories.includes(category.id);

          return (
            <button
              key={category.id}
              onClick={() => onToggle(category.id)}
              className={`px-4 py-2 rounded-2xl text-sm ${
                isActive ? "bg-black text-white" : "text-gray700 hover:bg-darkSlate/10 cursor-pointer duration-300"
              } cursor-pointer`}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
