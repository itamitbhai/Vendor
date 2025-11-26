import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../UI/Card";
import Badge from "../UI/Badge";

function VerificationStatus() {
  return (
    <Card className="card-soft">
      <CardHeader>
        <CardTitle>Verification Status</CardTitle>
      </CardHeader>
      <CardContent className="flex-between">
        <div>
          <div className="muted text-xs">Current status</div>
          <Badge variant="success">Verified</Badge>
        </div>
        <div className="muted text-xs">
          Last updated: 10 Nov 2025
          <br />
          KYC approved by VendorHub.
        </div>
      </CardContent>
    </Card>
  );
}

export default VerificationStatus;
