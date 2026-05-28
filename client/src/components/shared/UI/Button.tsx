import type { ComponentProps, ReactNode } from "react";

const BUTTON_VARIANT = {
  primary: "w-full",
  secondary: "w-full py-3",
  custom: "",
} as const;

type ButtonVariant = keyof typeof BUTTON_VARIANT;

interface ButtonProps {
  label?: string
  icon?: ReactNode;
  variant?: ButtonVariant;
  className?: string; 
}

function Button({
  label,
  icon,
  variant = "primary", 
  className,
  ...props
}: ButtonProps & ComponentProps<'button'>) {
  return (
    <button
      {...props}
      className={`flex items-center justify-center gap-2 py-1 ${BUTTON_VARIANT[variant]} ${className}`}
    >
      {icon && <span>{icon}</span>}
      <span>{label}</span>
    </button>
  );
}

export default Button;
