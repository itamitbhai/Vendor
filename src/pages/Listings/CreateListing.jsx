import React from "react";
import ListingForm from "../../components/Listings/ListingForm";
import { useNavigate } from "react-router-dom";

function CreateListing() {
  const navigate = useNavigate();

  function handleSubmit(data) {
    console.log("Created:", data);
    navigate("/listings");
  }

  return (
    <div className="space-y-4 max-w-3xl">
      <h1 className="text-xl font-semibold">Create Listing</h1>
      <ListingForm onSubmit={handleSubmit} />
    </div>
  );
}

export default CreateListing;
