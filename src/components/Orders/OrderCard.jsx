import React from "react";
import OrderStatusBadge from "./OrderStatusBadge";

function OrderCard({ order, onClick }) {
  return (
    <div className="list-row" style={{ cursor: "pointer" }} onClick={onClick}>
      <div>
        <div style={{ fontWeight: 500 }}>{order.id}</div>
        <div className="muted text-xs">{order.customer}</div>
      </div>
      <div style={{ textAlign: "right" }}>
        <div style={{ fontWeight: 500 }}>{order.total}</div>
        <div style={{ marginTop: 4 }}>
          <OrderStatusBadge status={order.status} />
        </div>
        <div className="muted text-xs" style={{ marginTop: 4 }}>
          {order.date}
        </div>
      </div>
    </div>
  );
}

export default OrderCard;
