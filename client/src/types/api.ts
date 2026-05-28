export type Role = 'ADMIN' | 'USER'

export type User = {
    username: string;
    email: string;
    roles: Role[]
  };
  
  export type AuthResponse = {
    jwt: string;
    user: User;
  };

  export type LogEntry = {
    timeStamp: number;
    level: string;
    loggerName: string;
    message: string;
    threadName: string;
  }

  export type ApiMetrics = {
    timeStamp: number;
    name: string;
    count: number;
    totalTime: number;
    max: number;
  }

  export type Tag = {
    id?: number;
    tagName: string;
  }

  export type Note = {
    id: number;
    title: string;
    content: string;
    isPinned: boolean;
    isArchived: boolean;
    lastAccessedAt: Date;
    createdAt: string;
    updatedAt: Date;
    tagSet: Tag[];
  }

  export const Event = {
    SYSTEM_METRICS: 'SYSTEM_METRICS',
    SYSTEM_LOGS: 'SYSTEM_LOGS',
    API_METRICS: 'API_METRICS'
  } as const;
  
  export type Event = typeof Event[keyof typeof Event];

  export type UserTableDataType = {
    id: string,
    username: string,
    email: string,
    roles: Role[]
  }

  export type SystemLogsTableDataType = {
    timeStamp: number;
    level: string;
    loggerName: string;
    message: string;
    threadName: string;
  }


  export const TableType = {
    UserTable: "users",
    SystemLogsTable: "systemLogs"
  }

  export type TableType = typeof TableType[keyof typeof TableType]

  export enum LogLevel {
    ERROR = 'ERROR',
    DEBUG = 'DEBUG',
    WARN = 'WARN',
    TRACE = 'TRACE',
    INFO = 'INFO'
  }

  export const LOG_LEVEL_BG_COLORS: Record<LogLevel, string> = {
    [LogLevel.ERROR]: 'bg-red-500',
    [LogLevel.DEBUG]: 'bg-blue-500',
    [LogLevel.WARN]: 'bg-yellow-500',
    [LogLevel.TRACE]: 'bg-gray-500',
    [LogLevel.INFO]: 'bg-gray-500'
  };