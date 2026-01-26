import { Button, type FillterButtonProps } from "@/components";

export default function FilterButton({ onApply, onClear }: FillterButtonProps) {
  return (
    <div className="fixed bg-white w-full bottom-0 py-6 flex justify-center gap-5 px-5 shadow-xl shadow-black">
      <Button type={"submit"} onClick={onApply} text="Confrim" className="w-[65%] h-15 bg-purple text-white rounded-[0.625rem] text-lg font-family-inter font-semibold"/>
      <Button  type="submit" onClick={onClear} text="Cancle" className="w-[30%] h-15 border border-gray300 rounded-[0.625rem] text-gray700 font-family-inter font-semibold"/>
      
    </div>
  )
}
