import classNames from 'classnames'

interface SwitchProps{
    isOn: boolean;
    handleToggle: ()=>void;
    name: string;
};

function Switch({isOn, handleToggle, name}: SwitchProps){
    return (
        <>
            <input type="checkbox" checked={isOn} onChange={handleToggle} name={name} id={name} className="w-0 h-0 invisible"/>
            <label htmlFor={name} className="flex w-[100px] h-[50px] bg-gray-600 relative rounded-[100px]">
                <span className={classNames("w-[45px] h-[45px] rounded-full bg-white absolute left-[2px] top-[2px]", {"left-[53px]":isOn})}></span>
            </label>
        </>
    );
}


export default Switch