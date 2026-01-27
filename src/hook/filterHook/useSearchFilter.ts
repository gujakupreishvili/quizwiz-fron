import { useMemo } from "react";

export const useSearchFilter = <T extends { name: string }>(
  items: T[] | undefined,
  searchText: string
) => {
  const filteredItems = useMemo(() => {
    if (!items) return [];
    if (!searchText) return items;
    return items.filter((item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [items, searchText]);

  const isEmpty = filteredItems.length === 0;

  return { filteredItems, isEmpty };
};
