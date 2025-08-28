import React, { useState } from "react";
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
import type { TooltipItem } from "chart.js";
import { TrendingUp } from "lucide-react";
import { useResponsive } from "../hooks/useResponsive";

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
  const [trendType, setTrendType] = useState<"buy" | "sell">("buy");
  const status = trendType;
  const statusLabel = STATUS_LABELS[status];
  const statusStyle = STATUS_COLORS[status];
  const { isMobile } = useResponsive();

  const chartData = {
    labels: data.chart.dates,
    datasets: [
      trendType === "buy"
        ? {
            label: "Shares Bought",
            data: data.chart.bought,
            fill: true,
            backgroundColor: "rgba(37, 99, 235, 0.15)",
            borderColor: "#2563eb",
            tension: 0.4,
            pointRadius: 0,
            borderWidth: 2,
            order: 1,
          }
        : {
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
          label: (ctx: TooltipItem<"line">) =>
            `${ctx.dataset.label}: ${ctx.parsed.y}`,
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
        },
      },
    },
  };

  const padding = isMobile ? 10 : 24;
  const headerFontSize = isMobile ? 13 : 18;
  const headerMargin = isMobile ? 10 : 24;
  const chartHeight = isMobile ? 120 : 220;
  const selectFontSize = isMobile ? 11 : 15;
  const selectPadding = isMobile ? "4px 10px" : "6px 18px";
  const selectMinWidth = isMobile ? 70 : 110;

  return (
    <div
      style={{
        background: "var(--surface-3, #1e293b)",
        borderRadius: 12,
        padding,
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
          marginBottom: headerMargin,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: isMobile ? 6 : 10,
          }}
        >
          <TrendingUp
            size={isMobile ? 15 : 20}
            color="#60a5fa"
            style={{ marginRight: isMobile ? 3 : 6 }}
          />
          <h3
            style={{
              color: "#fff",
              fontSize: headerFontSize,
              fontWeight: 600,
              margin: 0,
            }}
          >
            Share Trends
          </h3>
        </div>
        <select
          value={trendType}
          onChange={(e) => setTrendType(e.target.value as "buy" | "sell")}
          style={{
            background: "#23263a",
            color: "#fff",
            border: "1.5px solid #334155",
            borderRadius: 8,
            padding: selectPadding,
            fontSize: selectFontSize,
            fontWeight: 600,
            outline: "none",
            cursor: "pointer",
            minWidth: selectMinWidth,
            boxShadow: "none",
            appearance: "none",
            transition: "border 0.2s, background 0.2s",
          }}
        >
          <option value="buy">Buying</option>
          <option value="sell">Selling</option>
        </select>
      </div>
      {/* Status Info */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: isMobile ? 10 : 24,
          marginBottom: isMobile ? 10 : 18,
          flexWrap: "wrap",
        }}
      >
        <span style={{ color: "#cbd5e1", fontSize: isMobile ? 10 : 14 }}>
          Ends in: <b>{data.endsIn}</b>
        </span>
        <span style={{ color: "#94a3b8", fontSize: isMobile ? 9 : 13 }}>
          Next Payout: <b>{data.nextPayout}</b>
        </span>
        <span
          style={{
            background: statusStyle.bg,
            color: statusStyle.color,
            border: statusStyle.border,
            borderRadius: 12,
            padding: isMobile ? "2px 8px" : "4px 14px",
            fontSize: isMobile ? 9 : 13,
            fontWeight: 600,
            marginLeft: 6,
            boxShadow: "0 2px 8px #0002",
            display: "inline-block",
          }}
        >
          {statusLabel}
        </span>
      </div>
      {/* Chart */}
      <div
        style={{
          width: "100%",
          minHeight: chartHeight,
          height: isMobile ? "28vw" : "32vw",
          maxHeight: isMobile ? 180 : 340,
        }}
      >
        <Line data={chartData} options={options} className="bg-transparent" />
      </div>
    </div>
  );
};

export default ShareTrendsWidget;
