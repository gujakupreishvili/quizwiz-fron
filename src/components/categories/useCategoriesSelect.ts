import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export const useCategoriesSelect = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategories =
    searchParams
      .get("categories")
      ?.split(",")
      .map(Number)
      .filter(Boolean) || [];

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
    if (checkedCategories.length > 0) {
      setSearchParams({ categories: checkedCategories.join(",") });
    } else {
      setSearchParams({});
    }
  }, [checkedCategories, setSearchParams]);

  return {
    checkedCategories,
    setCheckedCategories,
    toogleCategory,
  };
};
