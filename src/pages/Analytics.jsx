import React from "react";
import MetricsGrid from "../components/Analytics/MetricsGrid";
import RevenueChart from "../components/Analytics/RevenueChart";
import BookingsChart from "../components/Analytics/BookingsChart";
import ExportButtons from "../components/Analytics/ExportButtons";

function AnalyticsPage() {
  return (
    <div className="space-y-4">
      <div className="flex-between">
        <div>
          <h1 className="text-xl font-semibold">Analytics</h1>
          <p className="muted text-xs">
            Track your revenue, bookings and performance.
          </p>
        </div>
        <ExportButtons />
      </div>

      <MetricsGrid />

      <div className="grid" style={{ gap: 16, gridTemplateColumns: "1.4fr 1.2fr" }}>
        <RevenueChart />
        <BookingsChart />
      </div>
    </div>
  );
}

export default AnalyticsPage;
