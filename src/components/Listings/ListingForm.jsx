import React, { useState } from "react";
import Input from "../UI/Input";
import Button from "../UI/Button";
import CategorySelect from "./CategorySelect";
import ImageUpload from "./ImageUpload";

function ListingForm({ initialData = {}, onSubmit }) {
  const [form, setForm] = useState({
    title: initialData.title || "",
    category: initialData.category || "",
    price: initialData.price || "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <Input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
      />

      <CategorySelect
        value={form.category}
        onChange={(val) => setForm({ ...form, category: val })}
      />

      <Input
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
      />

      <ImageUpload />

      <Button type="submit" className="w-full">
        Save Listing
      </Button>
    </form>
  );
}

export default ListingForm;
