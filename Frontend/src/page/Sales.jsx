import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash, FaPlus } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function Sales() {
  const [sales, setSales] = useState([]);

  // Fetch all sales
  const getSales = () => {
    axios
      .get("http://localhost:3000/getsales")
      .then((res) => setSales(res.data))
      .catch((err) => console.error("❌ Failed to fetch sales", err));
  };

  // Delete sale
  const deleteSale = (id) => {
    if (window.confirm("Are you sure you want to delete this sale?")) {
      axios
        .delete(`http://localhost:3000/deletesale/${id}`)
        .then(() => {
          alert("✅ Sale deleted");
          getSales(); // refresh data
        })
        .catch((err) => console.error("❌ Failed to delete", err));
    }
  };

  useEffect(() => {
    getSales();
  }, []);

  // Format price safely
  const formatPrice = (price) =>
    typeof price === "number" ? price.toFixed(2) : "0.00";

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6 ml-[240px]">
        <h1 className="text-3xl font-bold">🛒 Sales</h1>
        <NavLink to="/sales/add-sale">
          <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
            <FaPlus /> Add Sale
          </button>
        </NavLink>
      </div>

      <div className="overflow-x-auto bg-white rounded shadow-md ml-[250px]">
        <table className="min-w-full text-left">
          <thead>
            <tr className="bg-gray-900 text-white uppercase text-sm">
              <th className="p-4">#</th>
              <th className="p-4">Product</th>
              <th className="p-4">Quantity</th>
              <th className="p-4">Price</th>
              <th className="p-4">Total</th>
              <th className="p-4">Date</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale, index) => (
              <tr
                key={sale._id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-4 border">{index + 1}</td>
                <td className="p-4 border">{sale.productId?.productName || "N/A"}</td>
                <td className="p-4 border">{sale.quantitySold}</td>
                <td className="p-4 border">${formatPrice(sale.productId?.price)}</td>
                <td className="p-4 border">${formatPrice(sale.totalPrice)}</td>
                <td className="p-4 border">
                  {sale.dateSold
                    ? new Date(sale.dateSold).toISOString().split("T")[0]
                    : "N/A"}
                </td>
                <td className="p-4">
                  <button
                    onClick={() => deleteSale(sale._id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {sales.length === 0 && (
              <tr>
                <td colSpan="7" className="p-4 text-center text-gray-500">
                  No sales found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
