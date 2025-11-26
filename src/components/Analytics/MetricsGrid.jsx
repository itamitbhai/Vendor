import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";

const metrics = [
  { label: "Total Revenue", value: "₹4,28,500", change: "+18%" },
  { label: "Total Orders", value: "1,245", change: "+9%" },
  { label: "Repeat Customers", value: "27%", change: "+4%" },
  { label: "Cancellation Rate", value: "3.2%", change: "-1.1%" },
];

function MetricsGrid() {
  return (
    <div
      className="grid"
      style={{ gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}
    >
      {metrics.map((m) => (
        <Card key={m.label} className="card-soft">
          <CardHeader>
            <CardTitle style={{ fontSize: 13 }}>{m.label}</CardTitle>
          </CardHeader>
          <CardContent>
            <div style={{ fontSize: 22, fontWeight: 600 }}>{m.value}</div>
            <div className="muted text-xs" style={{ marginTop: 4 }}>
              {m.change} vs last period
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default MetricsGrid;
