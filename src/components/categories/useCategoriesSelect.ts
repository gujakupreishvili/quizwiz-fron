import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

export const useCategoriesSelect = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const isUserAction = useRef(false);

  const [checkedCategories, setCheckedCategories] = useState<number[]>(
    () =>
      searchParams.get("categories")?.split(",").map(Number).filter(Boolean) || []
  );

  useEffect(() => {
    if (isUserAction.current) {
      isUserAction.current = false;
      return;
    }
    const fromUrl =
      searchParams.get("categories")?.split(",").map(Number).filter(Boolean) || [];
    setCheckedCategories(fromUrl);
  }, [searchParams]);

  const toggleCategory = useCallback((categoryId: number) => {
    isUserAction.current = true;
    setCheckedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  }, []);

  useEffect(() => {
    if (!isUserAction.current) return;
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

  const setCheckedCategoriesExternal = useCallback((ids: number[]) => {
    isUserAction.current = true;
    setCheckedCategories(ids);
  }, []);

  return {
    checkedCategories,
    setCheckedCategories: setCheckedCategoriesExternal,
    toogleCategory: toggleCategory,
  };
};