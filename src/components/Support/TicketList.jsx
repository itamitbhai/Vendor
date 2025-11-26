import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import Badge from "../UI/Badge";

const tickets = [
  { id: "TCK-001", subject: "Payout not received", status: "open" },
  { id: "TCK-002", subject: "Issue with listing approval", status: "resolved" },
];

function TicketList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Tickets</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="list">
          {tickets.map((t) => (
            <div key={t.id} className="list-row">
              <div>
                <div style={{ fontWeight: 500 }}>{t.subject}</div>
                <div className="muted text-xs">{t.id}</div>
              </div>
              <Badge variant={t.status === "open" ? "warning" : "success"}>
                {t.status}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default TicketList;
