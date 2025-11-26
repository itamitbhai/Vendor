import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import Badge from "../UI/Badge";



const alerts = [
  { id: "LST-22", title: "Handmade Bamboo Basket", remaining: 3 },
  { id: "LST-45", title: "Kashmir Pashmina Shawl", remaining: 2 },
  { id: "LST-67", title: "Rajasthani Miniature Painting", remaining: 1 },
];

export default function LowStockAlerts() {
  return (
    <Card
      style={{
        border: "1px solid rgba(52,211,153,0.06)",
        boxShadow: "0 10px 30px rgba(16,185,129,0.04)",
      }}
    >
      <CardHeader className="flex items-center justify-between gap-3">
        <div>
          <CardTitle>
            <span style={{ color: "#10b981"  }}>Low Stock Alerts</span>
          </CardTitle>
          <div className="text-xs text-slate-400">
            Restock popular items before they sell out.
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full"
             style={{
               background: "linear-gradient(90deg,#34d39922,#06b6d422)", 
               border: "1px solid rgba(52,211,153,0.12)",
               color: "#065f46" 
             }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="5" fill="#34d399"></circle>
          </svg>
          <span className="text-[12px] font-medium" style={{ color: "#065f46" }}>
            Priority
          </span>
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col gap-3">
          {alerts.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 rounded-xl p-3 transition-transform"
              style={{
                background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(15,23,42,0.02))",
                border: "1px solid rgba(16,185,129,0.06)",
              }}
            >
              <div className="flex items-start gap-3 min-w-0">
                {/* left accent bar */}
                <div style={{
                  width: 6,
                  height: 48,
                  borderRadius: 6,
                  background: "linear-gradient(180deg,#34d399,#10b981)",
                  boxShadow: "0 6px 16px rgba(16,185,129,0.12)"
                }} />


                

                <div className="min-w-0">
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#10b984" }}>
                    {item.title}
                  </div>
                  <div className="text-xs" style={{ color: "#333333" }}>
                    ID: {item.id}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
       
                {typeof Badge === "function" ? (
                  <Badge className="px-3 py-1 rounded-full text-sm font-semibold"
                         style={{
                           background: "#34d399", 
                           color: "#042317",
                           boxShadow: "0 8px 20px rgba(52,211,153,0.14)",
                           border: "1px solid rgba(255,255,255,0.06)"
                         }}>
                    {item.remaining} left
                  </Badge>
                ) : (
                  <div
                    className="px-3 py-1 rounded-full text-sm font-semibold"
                    style={{
                      background: "#34d399",
                      color: "#042317",
                      boxShadow: "0 8px 20px rgba(52,211,153,0.14)",
                      border: "1px solid rgba(255,255,255,0.06)"
                    }}
                  >
                    {item.remaining} left
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
