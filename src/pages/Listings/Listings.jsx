import React from "react";
import Button from "../../components/UI/Button";
import ListingGrid from "../../components/Listings/ListingGrid";
import { useNavigate } from "react-router-dom";
import listingsData from "../../data/mockData";

function ListingsPage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-4">
      <div className="flex-between">
        <div>
          <h1 className="text-xl font-semibold">Listings</h1>
          <p className="muted text-xs">Manage products & services</p>
        </div>
        <Button onClick={() => navigate("/listings/new")}>
          + New Listing
        </Button>
      </div>

      <ListingGrid items={listingsData} />
    </div>
  );
}

export default ListingsPage;
