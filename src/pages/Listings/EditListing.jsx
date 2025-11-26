import React from "react";
import ListingForm from "../../components/Listings/ListingForm";
import { useNavigate, useParams } from "react-router-dom";
import listingsData from "../../data/mockData";

function EditListing() {
  const navigate = useNavigate();
  const { id } = useParams();
  const listing = listingsData.find((item) => item.id === id);

  function handleSubmit(data) {
    console.log("Updated:", data);
    navigate("/listings");
  }

  return (
    <div className="space-y-4 max-w-3xl">
      <h1 className="text-xl font-semibold">Edit Listing</h1>
      <ListingForm initialData={listing} onSubmit={handleSubmit} />
    </div>
  );
}

export default EditListing;
