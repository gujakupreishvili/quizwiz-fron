import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

type FilterValue = number[] | boolean | string;

export const useFilter = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const getFiltersFromUrl = () => {
    const result: Record<string, FilterValue> = {};
    searchParams.forEach((value, key) => {
      if (key === "my_quizzes" || key === "not_completed") {
        result[key] = value === "true" || value === "1";
      } else if (key === "sort") {
        result[key] = value;
      } else if (key === "levels" || key === "categories") {
        const parsed = value.split(",").map(Number).filter(Boolean);
        if (parsed.length > 0) {
          result[key] = parsed;
        }
      }
    });

    return result;
  };

  const [filters, setFilters] = useState<Record<string, FilterValue>>(() => ({
    categories: [],
    levels: [],
    ...getFiltersFromUrl(),
  }));

  const toggleArrayFilter = (filterKey: string, id: number) => {
    setFilters((prev) => {
      const currentArray = (prev[filterKey] as number[]) || [];
      return {
        ...prev,
        [filterKey]: currentArray.includes(id)
          ? currentArray.filter((item) => item !== id)
          : [...currentArray, id],
      };
    });
  };

  const toggleBooleanFilter = (filterKey: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterKey]: !prev[filterKey],
    }));
  };

  const setStringFilter = (filterKey: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [filterKey]: prev[filterKey] === value ? "" : value,
    }));
  };

  const toggleFilter = (filterKey: string, id?: number) => {
    if (id !== undefined) {
      toggleArrayFilter(filterKey, id);
    } else {
      toggleBooleanFilter(filterKey);
    }
  };

  const clearAll = () => {
    setFilters({
      categories: [],
      levels: [],
    });
    console.log("object")
  };

  const applyFilters = () => {
    const params = new URLSearchParams();

    Object.entries(filters).forEach(([key, value]) => {
      if (value === undefined || value === null) return;

      if (Array.isArray(value) && value.length > 0) {
        params.set(key, value.join(","));
      } else if (typeof value === "boolean" && value === true) {
        params.set(key, "1");
      } else if (typeof value === "string" && value !== "") {
        params.set(key, value);
      }
    });

    navigate(params.toString() ? `/?${params}` : "/");
  };

  const hasChanges = () => {
    const urlFilters = getFiltersFromUrl();

    return Object.keys(filters).some((key) => {
      const current = filters[key];
      const fromUrl = urlFilters[key];

      if (Array.isArray(current)) {
        const urlArray = (fromUrl as number[]) || [];
        return current.join(",") !== urlArray.join(",");
      }

      return current !== fromUrl;
    });
  };

  return {
    filters,
    toggleFilter,
    toggleArrayFilter,
    toggleBooleanFilter,
    setStringFilter,
    clearAll,
    applyFilters,
    hasChanges: hasChanges(),
  };
};
