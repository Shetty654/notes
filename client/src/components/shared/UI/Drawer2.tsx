import classNames from "classnames";

interface DrawerHeaderProps {
    title: String;
    children?: React.ReactNode;
    desc?: string;
}

export const DrawerHeader = ({ title, desc, children }: DrawerHeaderProps) => {
    return (
        <div className="p-2">
            <h2>{title}</h2>
            <small className="">{desc}</small>
            {children}
        </div>
    );
}

interface DrawerFooterProps {
    children: React.ReactNode;
    className?: string;
}

export const DrawerFooter = ({ children, className }: DrawerFooterProps) => {
    return (
        <div className={classNames("mt-auto", className)}>
            {children}
        </div>
    );
}

interface DrawerContentProps {
    children: React.ReactNode;
    className?: string;
}

export const DrawerContent = ({children, className}: DrawerContentProps) => {
    return (
        <div className={classNames("", {classNames:className!=null})}>
            {children}
        </div>
    )
}

interface DrawerProps {
    isOpen: boolean;
    children: React.ReactNode;
    onClose: () => void;
    position?: string;
    removeWhenClosed?: boolean;
}

export const Drawer = ({
    isOpen,
    children,
    onClose,
    position = "right",
    removeWhenClosed = true,
}: DrawerProps) => {
    return (
        <div>
            <div className={classNames("flex flex-col p-10 fixed w-1/3 h-full z-[1000] transition-transform duration-300 ease-in-out top-0 right-0 translate-x-0 bg-white shadow-sm", {"translate-x-full" : !isOpen})}>
                {children}
            </div>
            <div onClick={onClose} className={classNames("fixed invisible w-full h-full bg-black inset-0 z-0 opacity-0 transition-opacity 0.3s ease-in-out", {"opacity-50 visible z-[999]" : isOpen})}>

            </div>
        </div>
    );
}