// src/components/RecentOrders.jsx
import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import Badge from "../UI/Badge";
import { Truck, CheckCircle, Clock } from "lucide-react";

const rows = [
  { id: "ORD-101", customer: "Amit Kumar", total: "₹850", status: "Confirmed", time: "10 min ago" },
  { id: "ORD-102", customer: "Sherya Dutta", total: "₹1,200", status: "Pending", time: "45 min ago" },
  { id: "ORD-103", customer: "Vivek Gupta", total: "₹650", status: "Shipped", time: "2 hours ago" },
];

function StatusBadge({ status }) {
  if (status === "Confirmed")
    return <Badge variant="success" className="inline-flex items-center gap-2"><CheckCircle className="h-3 w-3" />{status}</Badge>;
  if (status === "Pending")
    return <Badge variant="warning" className="inline-flex items-center gap-2"><Clock className="h-3 w-3" />{status}</Badge>;
  if (status === "Shipped")
    return <Badge variant="outline" className="inline-flex items-center gap-2"><Truck className="h-3 w-3" />{status}</Badge>;

  return <Badge className="inline-flex items-center gap-2">{status}</Badge>;
}

function AvatarInitials({ name, size = 40 }) {
  const initials = name
    .split(" ")
    .map((n) => n[0] || "")
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      aria-hidden
      className="flex items-center justify-center rounded-full text-white font-semibold"
      style={{
        width: size,
        height: size,
        boxShadow: "0 8px 20px rgba(2,6,23,0.45)",
        // fallback if Tailwind not used: keep inline gradient below
      }}
      title={name}
    >
      <div
        className="flex items-center justify-center rounded-full w-full h-full"
        style={{
          background: "linear-gradient(135deg,#34d399,#059669)", // emerald-400 -> emerald-600 gradient (visual polish)
        }}
      >
        <span style={{ fontSize: Math.round(size * 0.36) }}>{initials}</span>
      </div>
    </div>
  );
}

export default function RecentOrders() {
  return (
    <Card>
      <CardHeader className="flex items-center justify-between bg-emerald-400 rounded-xl border border-white/6 p-3 transition transform hover:-translate-y-1 hover:shadow-lg">
        <div>
          <CardTitle>Recent Orders</CardTitle>
          <span className="text-xs text-slate-400">Last 24 hours</span>
        </div>
        <div className="text-xs text-slate-400 flex items-center gap-2">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/60 border border-white/6">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="opacity-80">
              <circle cx="12" cy="12" r="5" fill="#34d399"></circle> 
            </svg>
            Store live
          </span>
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col gap-3">
          {rows.map((row) => (
            <div
              key={row.id}
              className="group flex items-center justify-between gap-4 rounded-xl border border-white/6 bg-slate-900/60 p-3 transition transform hover:-translate-y-1 hover:shadow-lg"
              role="listitem"
            >
              <div className="flex items-center gap-3 min-w-0">
                <AvatarInitials name={row.customer} size={44} />

                <div className="min-w-0">
                  <div className="text-sm font-medium text-slate-100 truncate">{row.id}</div>
                  <div className="text-xs text-slate-400 truncate">{row.customer}</div>
                </div>
              </div>

              <div className="ml-auto flex flex-col items-end gap-2">
                <div className="text-sm font-semibold text-slate-100">{row.total}</div>

                <div className="flex items-center gap-2">
                  <StatusBadge status={row.status} />
                </div>

                <div className="text-[11px] text-slate-400 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="opacity-80">
                      <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2"></circle>
                    </svg>
                    {row.time}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
