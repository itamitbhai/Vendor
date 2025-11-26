import React from "react";

function SummaryCard({ title, value, trend, trendType = "neutral" }) {
  const trendColor =
    trendType === "up"
      ? "#22c55e"
      : trendType === "down"
      ? "#f97373"
      : "#9ca3af";

  return (
    <div className="card card-soft">
      <div className="summary-card-title">{title}</div>
      <div className="summary-value">{value}</div>
      {trend && (
        <div className="summary-trend" style={{ color: trendColor }}>
          {trendType === "up" && "▲ "}
          {trendType === "down" && "▼ "}
          {trend}
        </div>
      )}
    </div>
  );
}

export default SummaryCard;
