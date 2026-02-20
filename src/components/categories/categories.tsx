import type { CategoriesType } from "./categoriesType";
import { Filter } from "@/components";
import { FilterModal } from "@/modals";
import { useCategoriesManager } from "./useCategoriesManager";

export default function Categories() {
  const {
    data,
    checkedCategories,
    setCheckedCategories,
    toogleCategory,
    handleClick,
    isModalOpen,
  } = useCategoriesManager();

  return (
    <div className="px-4 lg:px-24 flex flex-col lg:flex-row lg:items-center lg:justify-between relative">
      <div className="flex items-center gap-4 mt-7 h-9.5 border-b border-gray200 lg:w-[90%] overflow-hidden">
        <p
          onClick={() => setCheckedCategories([])}
          className={`cursor-pointer h-full transition-all text-sm font-family-inter font-semibold whitespace-nowrap shrink-0 ${
            checkedCategories.length === 0
              ? "border-b-2 border-black text-black"
              : "text-gray500"
          }`}
        >
          All Quizzes
        </p>
        <div className="flex items-center gap-4 overflow-x-auto lg:overflow-visible flex-1 pb-4 -mb-4 scrollbar-hide">
          {data?.data.map((category: CategoriesType) => {
            const isActive = checkedCategories.includes(category.id);

            return (
              <p
                key={category.id}
                onClick={() => toogleCategory(category.id)}
                className={`cursor-pointer h-9.5 transition-all text-sm font-family-inter font-semibold whitespace-nowrap shrink-0 ${
                  isActive
                    ? "border-b-2 border-black text-black"
                    : "text-gray500"
                }`}
              >
                {category.name}
              </p>
            );
          })}
        </div>
      </div>
      <Filter click={handleClick} />

      {isModalOpen && <FilterModal onClose={handleClick} />}
    </div>
  );
}