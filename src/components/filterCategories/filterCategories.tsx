import type { CategoriesType } from "@/components/categories/categoriesType";
import { useAllCategories } from "@/hook";
import type { FilterCategoriesProps } from "./filterType";
import { useSearchFilter } from "@/hook/filterHook";

export default function FilterCategories({
  selectedCategories,
  onToggle,
  searchText,
}: FilterCategoriesProps) {
  const { data } = useAllCategories();

  const { filteredItems: filteredCategories, isEmpty } =
    useSearchFilter<CategoriesType>(data?.data, searchText);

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
        {filteredCategories.map((category: CategoriesType) => {
          const isActive = selectedCategories.includes(category.id);

          return (
            <button
              key={category.id}
              onClick={() => onToggle(category.id)}
              className={`px-4 py-2 rounded-2xl text-sm ${
                isActive ? "bg-black text-white" : "text-gray700"
              }`}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
