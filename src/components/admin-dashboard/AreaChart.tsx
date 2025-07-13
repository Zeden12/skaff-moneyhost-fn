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
  const labels = data.map((d) => d.name);
  const current = data.map((d) => d.value);
  const previous = data.map((d) => d.previousValue);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Previous month",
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
        label: "Selected month",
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
          boxWidth: 12,
          boxHeight: 12,
          font: { size: 13 },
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
          label: (ctx: any) => `$${ctx.parsed.y}`,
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
        },
      },
      y: {
        grid: {
          color: "#23263a",
        },
        ticks: {
          color: "#6b7280",
          callback: (value: number) => `$${value}`,
        },
      },
    },
  };

  return (
    <div
      style={{
        background: "var(--surface-3, #1e293b)",
        borderRadius: 12,
        padding: 24,
        border: "1px solid #334155",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 600, margin: 0 }}>
          {title}
        </h3>
        <div style={{ display: "flex", alignItems: "center", columnGap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              columnGap: 16,
              fontSize: 14,
            }}
          >
            <div
              style={{ display: "flex", alignItems: "center", columnGap: 8 }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: "#2563eb",
                }}
              ></div>
              <span style={{ color: "#94a3b8" }}>Previous month</span>
            </div>
            <div
              style={{ display: "flex", alignItems: "center", columnGap: 8 }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: "#1e40af",
                }}
              ></div>
              <span style={{ color: "#94a3b8" }}>Selected month</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              columnGap: 8,
              color: "#94a3b8",
              cursor: "pointer",
              userSelect: "none",
            }}
          >
            <span style={{ fontSize: 14 }}>{selectedMonth}</span>
          </div>
        </div>
      </div>
      <div style={{ height: 256 }}>
        <Line data={chartData} options={options} className="bg-transparent" />
      </div>
    </div>
  );
};

export default AreaChart;
