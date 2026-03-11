import {  useState } from "react";

export const useFilterInput = () => {
  const [searchText, setSearchText] = useState("");

  const clearSearch = () => {
    setSearchText("");
  };
  const filterByName = <T extends { name: string }>(items: T[] | undefined): T[] => {
    if (!items) return [];
    if (!searchText.trim()) return items;

    return items.filter(item =>
      item.name.toLowerCase().includes(searchText.toLowerCase())
    );
  };

  return {
    searchText,
    setSearchText,
    clearSearch,
    filterByName,
  };
};