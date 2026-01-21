import { NavLink } from "react-router-dom";
import { paths } from "../../config/paths";
import { PiNotepadLight } from "react-icons/pi"
import classNames from "classnames";
import { BsThreeDots } from "react-icons/bs";
import { LuUser } from "react-icons/lu";
import { FaChevronDown } from "react-icons/fa6";
import { IoSettingsOutline } from "react-icons/io5";

type SideNavigationItem = {
  name: string;
  to: string;
  icon: React.ReactNode;
};

type DashboardLayoutProps = {
  title: string;
  children?: React.ReactNode;
};

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const navigation: SideNavigationItem[] = [
    {
      name: "Notes", to: paths.app.notes.getHref(), icon: <PiNotepadLight size={20}/>,
    },
    {
      name: "To-Do List", to: paths.app.todo.getHref(), icon: <PiNotepadLight size={20}/>,
    },
  ];

  return (
    <div className="flex h-screen ">
      <aside className="w-64 flex flex-col justify-start items-center p-8 gap-8 bg-gray-100">
        <div className="flex justify-between w-full items-center">
          <div className="flex gap-2">
            <div className="w-10 h-10 border-2 justify-center items-center rounded-sm">
            <LuUser className="w-10 h-10 opacity-84"/>
            </div>
            <h2>user</h2>
          </div>
          <FaChevronDown />
        </div>
        <nav className="flex flex-col gap-10 w-full">
          {navigation.map((item) => (
            <NavLink key={item.name} to={item.to} className={({isActive})=>{
              return classNames(
                'flex w-full justify-between items-center',
                {"font-bold": isActive}
              )
            }}>
              <div className="flex gap-2 items-center justify-center">
                {item.icon}
                {item.name}
              </div>
              <BsThreeDots className="w-6 h-6 opacity-84"/>
            </NavLink>
          ))}
        </nav>
        <div className="w-full flex items-center gap-2 mt-auto">
        <IoSettingsOutline size={20}/>
        settings
        </div>
        
      </aside>

      <div className="flex flex-1 ">
        <main className="p-6 h-full bg-white rounded-lg flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
