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
import { TrendingUp } from "lucide-react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export type ShareTrendsWidgetData = {
  status: "buy" | "sell" | "closed";
  endsIn: string;
  nextPayout: string;
  chart: {
    dates: string[];
    bought: number[];
    sold: number[];
  };
};

const STATUS_LABELS: Record<string, string> = {
  buy: "BUYING",
  sell: "SELLING",
  closed: "CLOSED",
};

const STATUS_COLORS: Record<
  string,
  { bg: string; color: string; border: string }
> = {
  buy: { bg: "#dcfce7", color: "#22c55e", border: "#22c55e" },
  sell: { bg: "#fee2e2", color: "#ef4444", border: "#ef4444" },
  closed: { bg: "#e5e7eb", color: "#6b7280", border: "#6b7280" },
};

interface ShareTrendsWidgetProps {
  data: ShareTrendsWidgetData;
}

const ShareTrendsWidget: React.FC<ShareTrendsWidgetProps> = ({ data }) => {
  const status = data.status;
  const statusLabel = STATUS_LABELS[status];
  const statusStyle = STATUS_COLORS[status];

  const chartData = {
    labels: data.chart.dates,
    datasets: [
      {
        label: "Shares Bought",
        data: data.chart.bought,
        fill: true,
        backgroundColor: "rgba(37, 99, 235, 0.15)",
        borderColor: "#2563eb",
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 2,
        order: 1,
      },
      {
        label: "Shares Sold",
        data: data.chart.sold,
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
          label: (ctx: any) => `${ctx.dataset.label}: ${ctx.parsed.y}`,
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
        width: "100%",
        maxWidth: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Card Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <TrendingUp size={20} color="#60a5fa" style={{ marginRight: 6 }} />
          <h3
            style={{ color: "#fff", fontSize: 18, fontWeight: 600, margin: 0 }}
          >
            Share Trends
          </h3>
        </div>
        <span
          style={{
            fontWeight: 700,
            fontSize: 15,
            padding: "2px 14px",
            borderRadius: 8,
            background: statusStyle.bg,
            color: statusStyle.color,
            border: `1.5px solid ${statusStyle.border}`,
            letterSpacing: 1,
            marginLeft: 8,
          }}
        >
          {statusLabel}
        </span>
      </div>
      {/* Status Info */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          marginBottom: 18,
          flexWrap: "wrap",
        }}
      >
        <span style={{ color: "#cbd5e1", fontSize: 14 }}>
          Ends in: <b>{data.endsIn}</b>
        </span>
        <span style={{ color: "#94a3b8", fontSize: 13 }}>
          Next Payout: <b>{data.nextPayout}</b>
        </span>
      </div>
      {/* Chart */}
      <div
        style={{
          width: "100%",
          minHeight: 220,
          height: "32vw",
          maxHeight: 340,
        }}
      >
        <Line data={chartData} options={options} className="bg-transparent" />
      </div>
    </div>
  );
};

export default ShareTrendsWidget;
