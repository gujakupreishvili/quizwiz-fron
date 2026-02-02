import type { iconTypes } from "./iconsType";

export default function LevelIcon({ color }: iconTypes) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.8333 1.66675L2.5 11.6667H10L9.16667 18.3334L17.5 8.33342H10L10.8333 1.66675Z"
        stroke={color || "#7F56D9"}
        stroke-width="1.66667"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}
