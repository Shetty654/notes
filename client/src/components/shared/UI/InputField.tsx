import type { InputHTMLAttributes } from "react";

const INPUT_VARIANT = {
  primary: "w-full border border-[#2D2D31]",
};

type InputVariant = keyof typeof INPUT_VARIANT;

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  variant?: InputVariant;
};

function InputField({ variant = "primary", className, ...props }: InputFieldProps) {
  return (
    <input
      {...props}
      className={`rounded-xl p-3 text-white bg-[#18181C] 
        ${INPUT_VARIANT[variant]} ${className}`}
    />
  );
}

export default InputField;
