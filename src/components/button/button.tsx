import type { ButtonType } from "../../types/buttonType";

export default function Button({
  text,
  icon: Icon,
  Img,
  className = "",
  pTagStyle,
  iconStyle,
  isSelected = false,
  onClick,
  disabled = false,
}: ButtonType) {
  return (
    <button
      onClick={disabled ? undefined : onClick}
      className={`
         ${disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer"}
        ${className}
        ${isSelected ? "bg-[#E3E8EF]" : ""}
      `}
    >
      {Icon && <Icon className={iconStyle} />}
      {Img && <img src={Img} alt="button icon" />}
      {text && <p className={pTagStyle}>{text}</p>}
    </button>
  );
}
