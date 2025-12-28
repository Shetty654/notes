import type { InputHTMLAttributes } from "react";

const INPUT_VARIANT = {
  primary: "w-full border border-[#2B7FFF]",
};

type InputVariant = keyof typeof INPUT_VARIANT;

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  variant?: InputVariant;
};

function InputField({ variant = "primary", className, ...props }: InputFieldProps) {
  return (
    <input
      {...props}
      className={`rounded-sm p-3 text-white bg-transparent 
        ${INPUT_VARIANT[variant]}}`}
    />
  );
}

export default InputField;
