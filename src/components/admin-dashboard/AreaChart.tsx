import React from "react";
import { TooltipItem, ChartOptions } from "chart.js";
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
  const { isMobile } = useResponsive();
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

  const options: ChartOptions<"line"> = {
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
        position: "top",
        align: "end",
      },
      tooltip: {
        enabled: true,
        backgroundColor: "#23263a",
        titleColor: "#fff",
        bodyColor: "#fff",
        borderColor: "#444",
        borderWidth: 1,
        callbacks: {
          label: (ctx: TooltipItem<"line">) => `RWF ${ctx.parsed.y}`,
        },
      },
    },
    scales: {
      x: {
        type: "category",
        grid: {
          color: "#23263a",
        },
        ticks: {
          color: "#6b7280",
          font: { size: isMobile ? 9 : 12 },
        },
      },
      y: {
        type: "linear",
        grid: {
          color: "#23263a",
        },
        ticks: {
          color: "#6b7280",
          font: { size: isMobile ? 9 : 12 },
          callback: function (tickValue: string | number) {
            return `RWF ${tickValue}`;
          },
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
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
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
              gap: isMobile ? 8 : 16,
            }}
          >
            <select
              value={selectedMonth}
              onChange={(e) => onMonthChange && onMonthChange(e.target.value)}
              style={{
                background: "#23263a",
                color: "#fff",
                border: "1px solid #334155",
                borderRadius: 6,
                padding: isMobile ? "4px 8px" : "6px 12px",
                fontSize: isMobile ? 10 : 14,
                marginRight: isMobile ? 8 : 16,
                outline: "none",
                cursor: "pointer",
              }}
            >
              {months.map((month) => (
                <option key={month} value={month}>
                  {month}
                </option>
              ))}
            </select>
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
      </div>
      <div style={{ height: chartHeight }}>
        <Line data={chartData} options={options} className="bg-transparent" />
      </div>
    </div>
  );
};

export default AreaChart;
