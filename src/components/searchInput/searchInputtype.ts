export type searchInputprops = {
  searchText: string;
  setSearchText: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
};
