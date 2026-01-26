import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export const useCategoriesSelect = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategories =
    searchParams.get("categories")?.split(",").map(Number).filter(Boolean) ||
    [];

  const [checkedCategories, setCheckedCategories] =
    useState<number[]>(initialCategories);

  const toogleCategory = (categoryId: number) => {
    setCheckedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  useEffect(() => {
    setSearchParams(
      (prev) => {
        const newParams = new URLSearchParams(prev);
        newParams.delete("categories");

        if (checkedCategories.length > 0) {
          newParams.set("categories", checkedCategories.join(","));
        }

        return newParams;
      },
      { replace: true }
    );
  }, [checkedCategories, setSearchParams]);

  return {
    checkedCategories,
    setCheckedCategories,
    toogleCategory,
  };
};
