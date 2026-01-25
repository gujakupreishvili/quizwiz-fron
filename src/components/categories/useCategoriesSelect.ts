import { useState } from "react";

export const useCategoriesSelect = () => {
  const [checkedCategories, setCheckedCategories] = useState<string[]>([]);
  const toogleCategory = (categoryName: string) => {
    setCheckedCategories((prev) =>
      prev.includes(categoryName)
        ? prev.filter((name) => name !== categoryName)
        : [...prev, categoryName]
    );
  };
  return{
    checkedCategories,
    setCheckedCategories,
    toogleCategory
  }
};
