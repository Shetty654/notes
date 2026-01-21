import type { ComponentProps } from "react";

type InputFieldProps = ComponentProps<'input'> &  {
    label: string;
    name: string
}

function InputField({label, name, value, placeholder, type}: InputFieldProps){
    return (
        <div className="flex gap-6 justify-start items-center">
            <label className="font-light text-sm" htmlFor={name}>{label}</label>
            <input className="font-semibold" id={name} type={type} placeholder={placeholder} value={value}/>
        </div>
    );
}

export default InputField;