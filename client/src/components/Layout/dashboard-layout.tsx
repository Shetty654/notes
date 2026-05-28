import { NavLink } from "react-router-dom";
import { paths } from "../../config/paths";
import { PiNotepadLight } from "react-icons/pi"
import classNames from "classnames";
import { BsThreeDots } from "react-icons/bs";
import { LuLayoutDashboard, LuUser } from "react-icons/lu";
import { FaChevronDown } from "react-icons/fa6";
import { IoSettingsOutline } from "react-icons/io5";
import { LuListTodo } from "react-icons/lu";
import { GiBookshelf } from "react-icons/gi";
import { FiUsers } from "react-icons/fi";
import { PERMISSIONS, SCOPES } from "../../config/permission-map";
import { useUser } from "../../lib/auth";



type SideNavigationItem = {
  name: string;
  to: string;
  icon: React.ReactNode;
  requiredScope?: string;
};

type DashboardLayoutProps = {
  title: string;
  children?: React.ReactNode;
};

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {

  const user = useUser();
  console.log(user.data);
  if (!user.data) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }
  const userPermissions = PERMISSIONS[user.data.roles[0].split('_')[1]];

  const navigation: SideNavigationItem[] = [
    {
      name: "Notes", to: paths.app.notes.getHref(), requiredScope: SCOPES.canViewOwnNotes, icon: <PiNotepadLight size={18}/>,
    },
    {
      name: "To-Do List", to: paths.app.todo.getHref(), requiredScope: SCOPES.canViewOwnTodos, icon: <LuListTodo size={18}/>,
    },
    {
      name: "Reading List", to: paths.app.todo.getHref(), requiredScope: SCOPES.canViewOwnReadingList, icon: <GiBookshelf size={18}/>,
    },
    {
      name: "Dashboard", to: paths.app.todo.getHref(), requiredScope: SCOPES.canViewDashboard, icon: <LuLayoutDashboard size={18}/>,
    },
    {
      name: "Users", to: paths.app.todo.getHref(), requiredScope: SCOPES.canViewUsers, icon: <FiUsers size={18}/>,
    },
    {
      name: "system-metrics", to: paths.app.metrics.getHref(), requiredScope: SCOPES.canViewLogs, icon: <FiUsers size={18}/>,
    },
  ];

  const visibleNavigation = navigation.filter((item)=>{
    return userPermissions.includes(item.requiredScope);
  })

  return (
    <div className="flex h-screen ">
      <aside className="w-64 flex flex-col justify-start items-center p-3 gap-8 bg-white shadow-xl">
        <div className="flex justify-between w-full items-center bg-gradient-to-r from-[#677AE4] to-[#7257B3] rounded-xl p-4 text-white">
          <div className="flex gap-2 items-center justify-start">
            <LuUser className="w-10 h-10 opacity-70"/>
            <h2>{user.data.email}</h2>
          </div>
          <FaChevronDown />
        </div>
        <nav className="flex flex-col gap-2 w-full">
          {visibleNavigation.map((item) => (
            <NavLink key={item.name} to={item.to} className={({isActive})=>{
              return classNames(
                'flex w-full justify-between items-center text-xs p-4 rounded-xl ',
                {"font-bold text-white bg-gradient-to-r from-[#677AE4] to-[#7257B3]": isActive}
              )
            }}>
              <div className="flex gap-2 items-center justify-center font-semibold">
                {item.icon}
                {item.name}
              </div>
              <BsThreeDots size={18} className="opacity-50"/>
            </NavLink>
          ))}
        </nav>
        <div className="w-full flex items-center gap-2 mt-auto">
        <IoSettingsOutline size={20}/>
        settings
        </div>
        
      </aside>

      <div className="flex flex-1 ">
        <main className="p-0 h-full bg-white rounded-lg flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
