import type { ComponentProps } from "react";

type InputFieldProps = ComponentProps<'input'> &  {
    label?: string;
    name?: string;
    icon?: React.ReactNode;
}

function InputField({label, name, value, placeholder, type, icon}: InputFieldProps){
    return (
        <div className="flex gap-6 justify-start items-center">
            <label className="font-light text-sm flex gap-2 items-center justify-center" htmlFor={name}><span>{icon}</span>{label}</label>
            <input className="font-semibold" id={name} type={type} placeholder={placeholder} value={value}/>
        </div>
    );
}

export default InputField;