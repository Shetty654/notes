import type { EChartsOption } from "echarts";
import { ReactECharts } from "../../../../components/shared/UI/charts/react-echarts";
import {useSystemMetricsData } from "../../hooks/use-system-metrics";
import { MetricCard } from "./metric-card";

import ExtensibleTable from "../../../../components/shared/UI/table";
import { TableType } from "../../../../types/api";
import { useLogData } from "../../hooks/use-log-data";
import { useApiMetricsData } from "../../hooks/use-api-metrics";

const metricConfigs: Record<string, { 
    max: number; 
    unit: string;
    displayName: string;
  }> = {
    cpuUsage: { 
      max: 100, 
      unit: '%',
      displayName: 'CPU Usage'
    },
    processUptime: { 
      max: 24, 
      unit: 'hrs',
      displayName: 'Uptime'
    },
    memoryUsage: { 
      max: 100, 
      unit: '%',
      displayName: 'Memory Usage'
    },
    diskUsage: { 
      max: 100, 
      unit: '%',
      displayName: 'Disk Usage'
    },
  };

export const SystemInsights = () => {
    const { apiMetrics } = useApiMetricsData();
    const {systemMetrics} = useSystemMetricsData();
    const {logs} = useLogData();
    const currentMetric = systemMetrics[systemMetrics.length - 1];

    apiMetrics.sort((a, b)=>a.totalTime-b.totalTime);
    
    
    return (
        <div className="p-6 space-y-6">
            <div className="flex gap-6">
        {currentMetric &&
          Object.entries(currentMetric).map(([key, value]) => {
            const config = metricConfigs[key];
            if (!config) return null;
            return (
              <MetricCard
                key={key}
                value={value as number}
                unit={config.unit}
                max={config.max}
                label={config.displayName}
              />
            );
          })}
      </div>
            
            <div className="bg-white rounded-lg shadow p-6">
                
            </div>

            <div>
                {
                    <ExtensibleTable data={logs} rowHeight={20} isVirtualized={true} containerHeight={300} title="system-logs" type={TableType.SystemLogsTable}></ExtensibleTable>
                }
            </div>
        </div>
    );
};

function useLogsData(): { logs: any; } {
    throw new Error("Function not implemented.");
}
