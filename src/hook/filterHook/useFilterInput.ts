import { ROUTES } from "@/config";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const useFilterInput = () => {
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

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

  useEffect(() => {
    if (window.innerWidth >= 1024) {
      navigate(ROUTES.NOTFOUND);
    }
  }, []);
  return {
    searchText,
    setSearchText,
    clearSearch,
    filterByName,
  };
};