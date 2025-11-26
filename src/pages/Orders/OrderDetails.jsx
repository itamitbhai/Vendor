import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import ordersData from "../../data/orders";
import Button from "../../components/UI/Button";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/UI/Card";
import OrderStatusBadge from "../../components/Orders/OrderStatusBadge";
import OrderActions from "../../components/Orders/OrderActions";

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = ordersData.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="card card-center">
        <p>Order not found.</p>
        <Button className="mt-3" onClick={() => navigate("/orders")}>
          Back to Orders
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-3xl">
      <Button variant="outline" size="sm" onClick={() => navigate("/orders")}>
        ← Back
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Order {order.id}</CardTitle>
          <OrderStatusBadge status={order.status} />
        </CardHeader>
        <CardContent>
          <p className="muted text-xs">Customer</p>
          <p>{order.customer}</p>

          <p className="muted text-xs mt-3">Total Amount</p>
          <p className="text-lg font-semibold">{order.total}</p>

          <p className="muted text-xs mt-3">Placed at</p>
          <p>{order.date}</p>

          <p className="muted text-xs mt-3">Shipping Address</p>
          <p>{order.address || "Not provided"}</p>

          <div className="mt-4">
            <OrderActions order={order} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default OrderDetails;
