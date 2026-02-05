export type checkboxProps = {
  checked?: boolean;
  onChange: () => void;
  variant?: "primary" | "secondary";
  name?: string;
}