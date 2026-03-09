export default function TimerHover({ text }: { text: string | undefined}) {
  return (
    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 z-50">
      <div className="w-2.5 h-2.5 bg-gray900 rotate-45 mx-auto -mb-1.25" />
      <div className="bg-gray900 text-white text-xs font-bold px-3 py-2 rounded-lg whitespace-nowrap">
        {text}
      </div>
    </div>
  );
}