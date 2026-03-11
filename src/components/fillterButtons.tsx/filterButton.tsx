import { Button, CancleIcon, type FillterButtonProps } from "@/components";

export default function FilterButton({ onApply, onClear, hasChanges = true  }: FillterButtonProps) {
  return (
    <div className="fixed lg:static bg-white lg:bg-inherit w-full lg:w-[30%] bottom-0 py-6 lg:py-0 flex justify-center gap-5 px-5 lg:px-0  lg:shadow-noen shadow-xl lg:shadow-none shadow-black lg:items-center">
      <Button
        type="button"
        onClick={onApply}
        text="Confrim"
        disabled={!hasChanges}
        className="w-[65%] lg:w-[40%] h-15 lg:h-10 bg-purple text-white rounded-[0.625rem] text-lg lg:text-sm font-family-inter font-semibold"
      />
      <Button
        type="submit"
        onClick={onClear}
        text="Cancle"
        className="w-[30%] lg:hidden h-15 border border-gray300 rounded-[0.625rem] text-gray700 font-family-inter font-semibold"
      />
      <div className=" hidden lg:flex h-3 bg-gray300 w-px"></div>
      <div onClick={onClear} className="hidden lg:flex">
        <p className="text-sm text-gray500 font-family-inter font-normal pr-2 cursor-pointer">Reset all filter</p>
        <CancleIcon />
      </div>
    </div>
  );
}
