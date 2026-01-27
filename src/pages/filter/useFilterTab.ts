import { useState } from "react";

export function useFilterTabs() {
  const [active, setActive] = useState<"filter" | "sort">("filter");

  return {
    isFilter: active === "filter",
    isSort: active === "sort",
    showFilter: () => setActive("filter"),
    showSort: () => setActive("sort"),
  };
}