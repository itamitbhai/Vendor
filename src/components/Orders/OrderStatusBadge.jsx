import React from "react";
import { CheckCircle, Clock, Truck, XCircle } from "lucide-react";
import Badge from "../UI/Badge";

export default function OrderStatusBadge({ status }) {
  const normalized = status.toLowerCase();

  const config = {
    confirmed: {
      variant: "success",
      label: "Confirmed",
      icon: <CheckCircle className="h-3.5 w-3.5" />,
      style: {
        background: "rgba(34,197,94,0.15)",
        color: "#22c55e",
        border: "1px solid rgba(34,197,94,0.25)",
      },
    },
    pending: {
      variant: "warning",
      label: "Pending",
      icon: <Clock className="h-3.5 w-3.5" />,
      style: {
        background: "rgba(250,204,21,0.15)",
        color: "#facc15",
        border: "1px solid rgba(250,204,21,0.25)",
      },
    },
    shipped: {
      variant: "outline",
      label: "Shipped",
      icon: <Truck className="h-3.5 w-3.5" />,
      style: {
        background: "rgba(59,130,246,0.12)",
        color: "#60a5fa",
        border: "1px solid rgba(59,130,246,0.25)",
      },
    },
    cancelled: {
      variant: "danger",
      label: "Cancelled",
      icon: <XCircle className="h-3.5 w-3.5" />,
      style: {
        background: "rgba(239,68,68,0.15)",
        color: "#ef4444",
        border: "1px solid rgba(239,68,68,0.25)",
      },
    },
  };

  const item = config[normalized] || {
    variant: "outline",
    label: status,
    style: {},
  };

  return (
    <Badge
      variant={item.variant}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
      style={{
        ...item.style,
        boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
        backdropFilter: "blur(4px)",
      }}
    >
      {item.icon}
      {item.label}
    </Badge>
  );
}
