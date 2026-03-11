import { CancleIcon } from "@/components";
import { filterHeaderNavigation } from "./filterHeaderNavigation";

export default function FilterHeader({ clearAll }: { clearAll: VoidFunction }) {
  const { navigate } = filterHeaderNavigation();
  return (
    <header className="flex w-full justify-between items-center border-b border-gray300 px-5 py-7 bg-gray400">
      <h3
        onClick={clearAll}
        className="text-sm font-family-inter font-semibold text-gray500 cursor-pointer"
      >
        Reset
      </h3>

      <h2 className="text-sm font-family-inter font-semibold text-gray500">
        FILTERS
      </h2>

      <button onClick={() => navigate(-1)}>
        <CancleIcon />
      </button>
    </header>
  );
}
