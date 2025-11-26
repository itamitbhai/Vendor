import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import listingsData from "../../data/mockData";
import Button from "../../components/UI/Button";
import Badge from "../../components/UI/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/UI/Card";

function ListingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = listingsData.find((l) => l.id === id);

  if (!item) return <p>Listing not found.</p>;

  return (
    <div className="space-y-4">
      <Button variant="outline" onClick={() => navigate("/listings")}>
        ← Back
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>{item.title}</CardTitle>
          <Badge>{item.status}</Badge>
        </CardHeader>
        <CardContent>
          <p className="muted text-sm">{item.category}</p>
          <p className="text-lg font-semibold mt-2">{item.price}</p>
        </CardContent>
      </Card>
    </div>
  );
}

export default ListingDetails;
