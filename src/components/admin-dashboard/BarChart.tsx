import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

interface BarChartProps {
  title: string;
  data: Array<{ month: string; value: number }>;
  periods?: string[];
  selectedPeriod?: string;
  onPeriodChange?: (period: string) => void;
}

const BarChart: React.FC<BarChartProps> = ({
  title,
  data,
  periods = ["Last Year", "This Year"],
  selectedPeriod = "Last Year",
  onPeriodChange,
}) => {
  const labels = data.map((d) => d.month);
  const values = data.map((d) => d.value);

  const chartData = {
    labels,
    datasets: [
      {
        label: title,
        data: values,
        backgroundColor: "rgba(37, 99, 235, 0.8)",
        borderRadius: 8,
        barPercentage: 0.6,
        categoryPercentage: 0.7,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        backgroundColor: "#23263a",
        titleColor: "#fff",
        bodyColor: "#fff",
        borderColor: "#444",
        borderWidth: 1,
        callbacks: {
          label: (ctx: any) => `$${ctx.parsed.y.toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: "#23263a",
        },
        ticks: {
          color: "#cbd5e1",
        },
      },
      y: {
        grid: {
          color: "#23263a",
        },
        ticks: {
          color: "#cbd5e1",
          callback: (value: number) => `$${value.toLocaleString()}`,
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
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "#94a3b8",
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          <span style={{ fontSize: 14 }}>{selectedPeriod}</span>
        </div>
      </div>
      <div style={{ height: 192, width: "100%" }}>
        <Bar data={chartData} options={options} className="bg-transparent" />
      </div>
    </div>
  );
};

export default BarChart;
