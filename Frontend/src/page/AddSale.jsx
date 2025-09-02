import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddSale() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    productId: "",
    quantitySold: "",
    totalPrice: "",
  });

  // Fetch products
  useEffect(() => {
    axios
      .get("http://localhost:3000/getproduct")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("❌ Failed to fetch products", err));
  }, []);

  // Auto-calculate total price
  useEffect(() => {
    const selectedProduct = products.find((p) => p._id === formData.productId);
    if (selectedProduct && formData.quantitySold) {
      setFormData((prev) => ({
        ...prev,
        totalPrice: (selectedProduct.price * Number(formData.quantitySold)).toFixed(2),
      }));
    }
  }, [formData.productId, formData.quantitySold, products]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:3000/createsale", {
        productId: formData.productId,
        quantitySold: Number(formData.quantitySold),
        totalPrice: Number(formData.totalPrice),
      })
      .then(() => {
        alert("✅ Sale saved & stock updated!");
        navigate("/sales"); // Change this if your sales route is different
      })
      .catch((err) => {
        console.error("❌ Failed to save sale", err);
        alert("❌ Stock kuma filna");
      });
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 mt-20">➕ Add New Sale</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white shadow-md rounded-xl p-6">
        <div>
          <label className="block mb-1 font-medium">Product</label>
          <select
            name="productId"
            value={formData.productId}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded"
          >
            <option value="">Select a product</option>
            {products.map((p) => (
              <option key={p._id} value={p._id}>
                {p.productName} - ${p.price.toFixed(2)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-1 font-medium">Quantity</label>
          <input
            type="number"
            name="quantitySold"
            value={formData.quantitySold}
            onChange={handleChange}
            min="1"
            required
            className="w-full px-4 py-2 border rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Total Price ($)</label>
          <input
            type="text"
            name="totalPrice"
            value={formData.totalPrice}
            readOnly
            className="w-full px-4 py-2 border rounded bg-gray-100"
          />
        </div>

        <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
          Save Sale
        </button>
      </form>
    </div>
  );
}
