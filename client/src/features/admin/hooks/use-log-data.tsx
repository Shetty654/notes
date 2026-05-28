import { useEffect, useState } from "react";
import { useWsEvent } from "../../../hooks/use-ws";
import { Event, type LogEntry } from "../../../types/api";

export const useLogData = () => {
  const { data, isConnected } = useWsEvent(Event.SYSTEM_LOGS);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  useEffect(() => {
    if (!data?.logEntryList) return;

    setLogs((prev) => {
      const updated = [...prev, ...data.logEntryList];
      return updated.slice(-100);
    });
  }, [data]);

  return { logs, isConnected };
};