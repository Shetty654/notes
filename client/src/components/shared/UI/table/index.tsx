import React from "react";
import { TableType } from "../../../../types/api";
import { TableBodyRowsComponentFactory, TableEmptyRenderer } from "./row-renderer";
import { Window } from "../window/window";
import classNames from "classnames";


type HeaderRowType = {
  id: number;
  name: string;
  width: string;
  showHeader: boolean;
};


type headerType = {
  [key: string]: HeaderRowType[];
};

const UserTableColumnHeaders = [
  { id: 1, name: "Username", width: "33%" },
  { id: 2, name: "Email", width: "33%" },
  { id: 3, name: "Roles", width: "33%" },
];


export const SystemLogsColumnHeaders = [
  { id: 2, name: "level", width: "6%", showHeader: false },
  { id: 1, name: "timestamp", width: "14%", showHeader: false },
  { id: 3, name: "log", width: "80%", showHeader: false },
]

// poor mans factory
const headerColumnsFactory: headerType = {
  [TableType.UserTable]: UserTableColumnHeaders,
  [TableType.SystemLogsTable]: SystemLogsColumnHeaders
};

const ExtensibleTable = (props: {
  title: string;
  type: TableType;
  data: any[];
  isVirtualized: boolean;
  rowHeight: number;
  containerHeight: number;
}) => {
  const { title, type, data, isVirtualized, rowHeight, containerHeight } = props;

  // pick the right header columns
  const headerColumns: HeaderRowType[] = React.useMemo(
    () => headerColumnsFactory[type] ?? [],
    [type]
  );

  // pick the right row renderer
  const RowRenderer = React.useMemo(
    () => TableBodyRowsComponentFactory[type] ?? TableEmptyRenderer,
    [type]
  );

  function handleScroll(event: any): void {
    console.log(event);
  }

  return (
    <div onScroll={handleScroll} className="font-mono bg-[#101828]">
      <div className="flex bg-[#101828] px-4">
        {
          headerColumns.map(({ name, id, width, showHeader }) => {
            return <div className={classNames("text-gray-500 text-sm py-2 text-left uppercase", {"invisible": !showHeader})} key={id} style={{ width }}>{name}</div>
          })
        }
      </div>
      <div className="flex flex-col">
        <RowRenderer rowHeight={rowHeight} containerHeight={containerHeight} isVirtualized={isVirtualized} data={data}></RowRenderer>
      </div>
    </div>
  );
};

export default ExtensibleTable;
