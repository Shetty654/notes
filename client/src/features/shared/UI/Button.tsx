import type { ReactNode } from "react";

const BUTTON_VARIANT = {
  primary: "w-full bg-[#6E54B5] text-white",
  secondary: "w-full border border-[#2B7FFF] text-white",
} as const;

type ButtonVariant = keyof typeof BUTTON_VARIANT;

interface ButtonProps {
  onClick?: () => void;
  label: string;
  icon?: ReactNode;
  variant?: ButtonVariant;
}

function Button({
  onClick,
  label,
  icon,
  variant = "primary", 
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 p-3 rounded-sm ${BUTTON_VARIANT[variant]}`}
    >
      {icon && <span>{icon}</span>}
      <span>{label}</span>
    </button>
  );
}

export default Button;
