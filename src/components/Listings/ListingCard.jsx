import React from "react";
import Button from "../UI/Button";
import Badge from "../UI/Badge";

function ListingCard({ item, onView }) {
  return (
    <div className="card card-soft">
      <div className="summary-value">{item.title}</div>
      <div className="muted text-xs">{item.category}</div>

      <div className="flex-between mt-3">
        <span className="text-sm font-semibold">{item.price}</span>
        <Badge variant={item.status === "active" ? "success" : "warning"}>
          {item.status}
        </Badge>
      </div>

      <Button size="sm" className="mt-3 w-full" onClick={onView}>
        View Details
      </Button>
    </div>
  );
}

export default ListingCard;
