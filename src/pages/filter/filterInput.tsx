import { SearchIcon } from "@/components";

export default function FilterInput() {
  return (
    <div className="py-6 px-5 flex items-center gap-2 border-b border-gray300">
      <SearchIcon />
      <input type="text" placeholder="Search" className="outline-none w-full" />
    </div>
  )
}
