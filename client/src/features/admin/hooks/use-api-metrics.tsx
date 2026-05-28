import { useEffect, useState } from "react";
import { useWsEvent } from "../../../hooks/use-ws";
import { Event, type ApiMetrics } from "../../../types/api";

export const useApiMetricsData = () => {
    const { isConnected, data } = useWsEvent(Event.API_METRICS);
    const [apiMetrics, setApiMetrics] = useState<ApiMetrics[]>([]);

    useEffect(()=>{
        if(!apiMetrics.apiMetricsList){
            return;
        }
        setApiMetrics((prev)=>{
            const updated = [...prev, data].slice(-100);
            return updated;
        });
    }, [data]);

    return {
        apiMetrics
    };
};