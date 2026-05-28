import type { EChartsOption } from "echarts";
import { ReactECharts } from "../../../../components/shared/UI/charts/react-echarts";

export const getGaugeOptions = (
    label: string,
    value: number
  ): EChartsOption => {
    return {
      series: [
        {
          name: label,
          type: "gauge",
          progress: {
            show: true,
          },
          detail: {
            valueAnimation: true,
            formatter: "{value}",
            fontSize: 18
          },
          color: value > 70 ? 'red': '#5070dd',
          data: [
            {
              value: value.toFixed(2),
              name: label,
            },
          ],
        },
      ],
    };
  };

interface MetricCardProps {
    label: string;
    value: number;
    unit: string;
    max: number;
  }
  
  export const MetricCard = ({ label, value }: MetricCardProps) => {
    return (
      <div className="w-64 h-64 bg-white rounded-xl shadow-xl flex justify-center items-center">
        <ReactECharts option={getGaugeOptions(label, value)} style={{height:'450px'}}/>
      </div>
    );
  };