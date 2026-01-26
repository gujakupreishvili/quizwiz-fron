import { useAllCategories } from "@/hook";
import type { CategoriesType } from "./categoriesType";
import { useCategoriesSelect } from "./useCategoriesSelect";
import { Filter } from "@/components";
import { useWindowCheck } from "./useWindowCheck";
import { FilterModal } from "@/modals";

export default function Categories() {
  const { data } = useAllCategories();
  const { checkedCategories, setCheckedCategories, toogleCategory } =
    useCategoriesSelect();
  const { handleClick, isModalOpen } = useWindowCheck();

  return (
    <div className="px-4 lg:px-24 flex flex-col lg:flex-row lg:items-center lg:justify-between relative">
      <div className="flex items-center gap-4 mt-7 h-9.5 border-b border-gray200 lg:w-[90%]">
        <p
          onClick={() => setCheckedCategories([])}
          className={`cursor-pointer h-full transition-all text-sm font-family-inter font-semibold ${
            checkedCategories.length === 0
              ? "border-b-2 border-black text-black"
              : "text-gray500"
          }`}
        >
          All Quizzes
        </p>

        {data?.data.map((category: CategoriesType) => {
          const isActive = checkedCategories.includes(category.id);

          return (
            <p
              key={category.id}
              onClick={() => toogleCategory(category.id)}
              className={`cursor-pointer  h-full transition-all text-sm font-family-inter font-semibold ${
                isActive ? "border-b-2 border-black text-black" : "text-gray500"
              }`}
            >
              {category.name}
            </p>
          );
        })}
      </div>
      <Filter click={handleClick} />

      {isModalOpen && <FilterModal />}
    </div>
  );
}
