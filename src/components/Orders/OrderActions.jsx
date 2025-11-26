import React from "react";
import Button from "../UI/Button";

function OrderActions({ order }) {
  return (
    <div className="flex" style={{ gap: 8 }}>
      <Button variant="outline" size="sm">
        View Invoice
      </Button>
      {order.status === "pending" && (
        <Button variant="outline" size="sm">
          Cancel Order
        </Button>
      )}
    </div>
  );
}

export default OrderActions;
