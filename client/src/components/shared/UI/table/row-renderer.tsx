
import classNames from "classnames";
import { LOG_LEVEL_BG_COLORS, LogLevel, TableType, type SystemLogsTableDataType, type UserTableDataType } from "../../../../types/api";
import { Window } from "../window/window";
import { Children } from "react";
import { SystemLogsColumnHeaders } from ".";


const TableEmptyRenderer = (props: any) => null;

// each table has a custom body renderer
const UsersTableRowsMapper = (props: { data: UserTableDataType[] }) => {
  const { data } = props;

  const rows = data;

  return (
    <>
    {
      rows?.map((item) => (
        <div className="border-b border-gray-300" key={item.id}>
            <div className="py-2">{item.username}</div>
            <div className="py-2">{item.email}</div>
            <div className="py-2">{item.roles.join()}</div>
        </div>
      ))} 
      
    </>
  );
};

const SystemLogsTableRowsMapper = (props: { 
  data: SystemLogsTableDataType[], 
  isVirtualized: boolean, 
  rowHeight: number, 
  containerHeight: number 
}) => {
  const { data, isVirtualized, rowHeight, containerHeight } = props;

  const children = data?.map((item, index) => {
    const logColorCode = LOG_LEVEL_BG_COLORS[item.level as LogLevel];
    
    return (
      <div className="text-sm flex min-w-0 text-xs bg-[#181A1F] text-white" key={item.id}>
        <div className={`w-2 h-6 ${logColorCode}`}></div>
        <div>{new Date(item.timeStamp).toLocaleString()}</div>
        <div>
          <p>
            t={new Date(item.timeStamp).toLocaleString()} lvl={item.level} logger={item.loggerName} thread={item.threadName} message={item.message}
          </p>
        </div>
      </div>
    );
  });

  return (
    <>
      {isVirtualized ? (
        <Window children={children} rowHeight={rowHeight} height={containerHeight} />
      ) : (
        children
      )}
    </>
  );
};


const TableBodyRowsComponentFactory = {
  [TableType.UserTable]: UsersTableRowsMapper,
  [TableType.SystemLogsTable]: SystemLogsTableRowsMapper
};

export {
  TableBodyRowsComponentFactory,
  UsersTableRowsMapper,
  TableEmptyRenderer
};