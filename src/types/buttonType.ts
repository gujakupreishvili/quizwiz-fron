export type ButtonType ={
  text?: string;
  icon?: React.ElementType | undefined;
  Img?: string;
  className?: string;
  pTagStyle?: string;
  iconStyle?: string;
  isSelected?: boolean;
  onClick?: () => void;
  disabled?: boolean;
}