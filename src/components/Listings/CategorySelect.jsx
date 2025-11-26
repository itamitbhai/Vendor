import React from "react";
import Select from "../UI/Select";

function CategorySelect({ value, onChange }) {
  return (
    <Select
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">Select category</option>
      <option value="Handicraft">Handicraft</option>
      <option value="Homestay">Homestay</option>
      <option value="Experience">Experience</option>
    </Select>
  );
}

export default CategorySelect;
