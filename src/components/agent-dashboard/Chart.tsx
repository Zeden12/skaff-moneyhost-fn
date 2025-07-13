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

const data = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  datasets: [
    {
      label: "Withdrawals",
      data: [100000, 120000, 180000, 150000, 170000, 130000],
      fill: true,
      backgroundColor: "rgba(99, 102, 241, 0.15)",
      borderColor: "#6366f1",
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: "#6366f1",
      borderWidth: 2,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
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
        label: (ctx: any) => `${ctx.parsed.y} Rwf`,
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
        callback: (value: number) => `${value} Rwf`,
      },
    },
  },
};

const Chart: React.FC = () => (
  <div
    style={{
      flex: 2,
      minWidth: 320,
      background: "#181c2f",
      borderRadius: 16,
      padding: 24,
      marginBottom: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "stretch",
      width: "100%",
      maxWidth: "100%",
      boxSizing: "border-box",
    }}
  >
    <div
      style={{
        color: "#94a3b8",
        fontWeight: 600,
        fontSize: 15,
        marginBottom: 8,
      }}
    >
      WITHDRAWAL TREND
    </div>
    <div style={{ color: "#fff", fontWeight: 700, fontSize: 24 }}>
      200,000 Rwf
    </div>
    <div style={{ color: "#94a3b8", fontSize: 13, marginBottom: 16 }}>
      50 Orders
    </div>
    <div
      style={{
        width: "100%",
        minWidth: 0,
        minHeight: 320,
        height: "40vw",
        maxHeight: 480,
        background: "#23263a",
        borderRadius: 12,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxSizing: "border-box",
        marginTop: 8,
      }}
    >
      <div
        style={{ width: "100%", height: "100%", minHeight: 320, minWidth: 0 }}
      >
        <Line
          data={data}
          options={options}
          style={{ background: "transparent" }}
        />
      </div>
    </div>
  </div>
);

export default Chart;
