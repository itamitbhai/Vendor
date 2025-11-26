import React from "react";
import Input from "../UI/Input";
import Select from "../UI/Select";

function OrderFilters({ filters, onChange }) {
  function handleChange(e) {
    onChange({ ...filters, [e.target.name]: e.target.value });
  }

  return (
    <div className="flex" style={{ gap: 12, flexWrap: "wrap" }}>
      <Input
        name="search"
        placeholder="Search by order ID or customer..."
        value={filters.search}
        onChange={handleChange}
        style={{ maxWidth: 260 }}
      />
      <Select
        name="status"
        value={filters.status}
        onChange={handleChange}
        style={{ maxWidth: 180 }}
      >
        <option value="all">All statuses</option>
        <option value="confirmed">Confirmed</option>
        <option value="pending">Pending</option>
        <option value="shipped">Shipped</option>
        <option value="cancelled">Cancelled</option>
      </Select>
    </div>
  );
}

export default OrderFilters;
