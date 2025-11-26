import React from "react";
import { useNavigate } from "react-router-dom";
import ListingCard from "./ListingCard";

function ListingGrid({ items }) {
  const navigate = useNavigate();

  return (
    <div
      className="grid"
      style={{
        gap: 16,
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      }}
    >
      {items.map((item) => (
        <ListingCard
          key={item.id}
          item={item}
          onView={() => navigate(`/listings/${item.id}`)}
        />
      ))}
    </div>
  );
}

export default ListingGrid;
