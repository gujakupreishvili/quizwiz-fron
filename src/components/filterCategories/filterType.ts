export type FilterCategoriesProps = {
  selectedCategories: number[];
  onToggle: (id: number) => void;

  searchText: string;
};
