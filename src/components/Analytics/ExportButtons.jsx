import React from "react";
import Button from "../UI/Button";

function ExportButtons() {
  return (
    <div className="flex" style={{ gap: 8 }}>
      <Button variant="outline" size="sm">
        Export CSV
      </Button>
      <Button variant="outline" size="sm">
        Export PDF
      </Button>
    </div>
  );
}

export default ExportButtons;
