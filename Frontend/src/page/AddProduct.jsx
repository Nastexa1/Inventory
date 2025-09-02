import React, { useState } from "react";
import axios from "axios";

export default function AddProduct() {
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/createproduct", {
        productName,
        category,
        price,
        stock,
      });
      alert("✅ Product created successfully!");
      // Reset the form
      setProductName("");
      setCategory("");
      setPrice("");
      setStock("");
    } catch (error) {
      alert("❌ Failed to create product.");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 mt-20">➕ Add New Product</h1>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-white shadow-md rounded-xl p-6"
      >
        <div>
          <label className="block mb-1 font-medium">Product Name</label>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="w-full px-4 py-2 border rounded"
            placeholder="e.g. Sugar 1kg"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border rounded"
            placeholder="e.g. Food / Cleaning"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Price ($)</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-4 py-2 border rounded"
            placeholder="e.g. 12.99"
            step="0.01"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Stock Quantity</label>
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="w-full px-4 py-2 border rounded"
            placeholder="e.g. 100"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
        >
          Save Product
        </button>
      </form>
    </div>
  );
}
