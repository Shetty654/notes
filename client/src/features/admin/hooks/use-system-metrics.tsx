import { useEffect, useState } from "react";
import { useWsEvent } from "../../../hooks/use-ws";
import { Event } from "../../../types/api";

export const useSystemMetricsData = () => {
const { data, isConnected } = useWsEvent(Event.SYSTEM_METRICS);
  const [systemMetrics, setSystemMetrics] = useState([]);

  useEffect(()=>{
    setSystemMetrics((prev)=>{
        const updated = [...prev, data];
        return updated.slice(-100);
    })
  }, [data])
  

  return { systemMetrics, isConnected };
};