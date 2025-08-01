import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { useResponsive } from "../../hooks/useResponsive";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

interface AreaChartProps {
  title: string;
  data: Array<{ name: string; value: number; previousValue: number }>;
  months?: string[];
  selectedMonth?: string;
  onMonthChange?: (month: string) => void;
}

const AreaChart: React.FC<AreaChartProps> = ({
  title,
  data,
  months = ["April 2021", "March 2021"],
  selectedMonth = "April 2021",
  onMonthChange,
}) => {
  const { isMobile, isTablet } = useResponsive();
  const labels = data.map((d) => d.name);
  const current = data.map((d) => d.value);
  const previous = data.map((d) => d.previousValue);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Buying Price",
        data: previous,
        fill: true,
        backgroundColor: "rgba(37, 99, 235, 0.15)",
        borderColor: "#2563eb",
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2,
        order: 1,
      },
      {
        label: "Selling Price",
        data: current,
        fill: true,
        backgroundColor: "rgba(30, 64, 175, 0.15)",
        borderColor: "#1e40af",
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: "#1e40af",
        borderWidth: 2,
        order: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: {
          color: "#cbd5e1",
          boxWidth: isMobile ? 8 : 12,
          boxHeight: isMobile ? 8 : 12,
          font: { size: isMobile ? 10 : 13 },
        },
        position: "top" as const,
        align: "end" as const,
      },
      tooltip: {
        enabled: true,
        backgroundColor: "#23263a",
        titleColor: "#fff",
        bodyColor: "#fff",
        borderColor: "#444",
        borderWidth: 1,
        callbacks: {
          label: (ctx: any) => `RWF ${ctx.parsed.y}`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: "#23263a",
        },
        ticks: {
          color: "#6b7280",
          font: { size: isMobile ? 9 : 12 },
        },
      },
      y: {
        grid: {
          color: "#23263a",
        },
        ticks: {
          color: "#6b7280",
          font: { size: isMobile ? 9 : 12 },
          callback: (value: number) => `RWF ${value}`,
        },
      },
    },
  };

  const padding = isMobile ? 10 : 24;
  const headerFontSize = isMobile ? 13 : 18;
  const headerMargin = isMobile ? 10 : 24;
  const chartHeight = isMobile ? 140 : 256;

  return (
    <div
      style={{
        background: "var(--surface-3, #1e293b)",
        borderRadius: 12,
        padding,
        border: "1px solid #334155",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: headerMargin,
        }}
      >
        <h3
          style={{
            color: "#fff",
            fontSize: headerFontSize,
            fontWeight: 600,
            margin: 0,
          }}
        >
          {title}
        </h3>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            columnGap: isMobile ? 8 : 16,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              columnGap: isMobile ? 4 : 8,
            }}
          >
            <div
              style={{
                width: isMobile ? 8 : 12,
                height: isMobile ? 8 : 12,
                borderRadius: "50%",
                background: "#2563eb",
              }}
            ></div>
            <span style={{ color: "#94a3b8", fontSize: isMobile ? 9 : 13 }}>
              Previous month
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              columnGap: isMobile ? 4 : 8,
            }}
          >
            <div
              style={{
                width: isMobile ? 8 : 12,
                height: isMobile ? 8 : 12,
                borderRadius: "50%",
                background: "#1e40af",
              }}
            ></div>
            <span style={{ color: "#94a3b8", fontSize: isMobile ? 9 : 13 }}>
              Selected month
            </span>
          </div>
        </div>
      </div>
      <div style={{ height: chartHeight }}>
        <Line data={chartData} options={options} className="bg-transparent" />
      </div>
    </div>
  );
};

export default AreaChart;
