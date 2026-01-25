import { useAllCategories } from "@/hook";
import type { CategoriesType } from "./categoriesType";
import { useCategoriesSelect } from "./useCategoriesSelect";

export default function Categories() {
  const { data } = useAllCategories();
  const { checkedCategories, setCheckedCategories, toogleCategory } =
    useCategoriesSelect();

  return (
    <div className="px-4 lg:px-24">
      <div className="flex items-center gap-4 mt-7 h-9.5 border-b border-gray200">
        <p
          onClick={() => setCheckedCategories([])}
          className={`cursor-pointer h-full transition-all ${
            checkedCategories.length === 0 ? "border-b-2 border-black" : ""
          }`}
        >
          All Quizzes
        </p>

        {data?.data.map((category: CategoriesType) => {
          const isActive = checkedCategories.includes(category.name);

          return (
            <p
              key={category.id}
              onClick={() => toogleCategory(category.name)}
              className={`cursor-pointer h-full transition-all ${
                isActive ? "border-b-2 border-black" : ""
              }`}
            >
              {category.name}
            </p>
          );
        })}
      </div>
    </div>
  );
}
