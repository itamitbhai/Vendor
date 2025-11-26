import React from "react";
import SummaryCard from "../components/Dashboard/SummaryCard";
import RecentOrders from "../components/Dashboard/RecentOrders";
import LowStockAlerts from "../components/Dashboard/LowStockAlerts";
import ActivityChart from "../components/Dashboard/ActivityChart";
import QuickActions from "../components/Dashboard/QuickActions";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/UI/Card";

function Dashboard() {
  return (
    <div className="space-y-4">
      <QuickActions />

      <div className="summary-grid">
        <SummaryCard
          title="Today's Orders"
          value="12"
          trend="+12% vs yesterday"
          trendType="up"
        />
        <SummaryCard
          title="Revenue (INR)"
          value="₹18,450"
          trend="+8% vs last week"
          trendType="up"
        />
        <SummaryCard
          title="Active Listings"
          value="24"
          trend="+4 new this week"
          trendType="neutral"
        />
        <SummaryCard
          title="Average Rating"
          value="4.7"
          trend="12 new reviews"
          trendType="up"
        />
      </div>

      <div className="grid" style={{ gap: 16, gridTemplateColumns: "2fr 1.4fr" }}>
        <ActivityChart />
        <LowStockAlerts />
      </div>

      <RecentOrders />
    </div>
  );
}

export default Dashboard;
