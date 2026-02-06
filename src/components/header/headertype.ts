import type { Dispatch, SetStateAction } from "react";

export type HeaderProps = {
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>
}