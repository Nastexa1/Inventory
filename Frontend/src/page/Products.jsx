import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);

  const getProducts = () => {
    axios
      .get("http://localhost:3000/getproduct")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error("❌ Error fetching products:", err);
      });
  };
  const deleteProduct = (id) => {
    axios
      .delete(`http://localhost:3000/deleteproduct/${id}`)
      .then(() => {
        alert("✅ Product deleted");
        getProducts(); // Refresh list
      })
      .catch((err) => {
        console.error("❌ Failed to delete:", err);
      });
  
};



  useEffect(() => {
    getProducts();
    deleteProduct();
  }, []);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold ml-[240px]">📦 Products</h1>
        <NavLink to="/products/add-product">
          <button className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded hover:bg-white hover:text-black transition">
            <FaPlus /> Add Product
          </button>
        </NavLink>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow-md ml-[250px]">
        <table className="min-w-full text-left">
          <thead>
            <tr className="bg-gray-900 text-white uppercase text-sm">
              <th className="p-4">#</th>
              <th className="p-4">Product Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price ($)</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item, index) => (
              <tr key={item._id} className="border-b hover:bg-gray-50 transition">
                <td className="p-4 border">{index + 1}</td>
                <td className="p-4 border">{item.productName}</td>
                <td className="p-4 border">{item.category}</td>
                <td className="p-4 border">${item.price?.toFixed(2)}</td>
                <td className="p-4 border">{item.stock}</td>
                <td className="p-4 flex gap-2">
                  <NavLink to={`/products/edit/${item._id}`}>
  <button className="text-yellow-600 hover:text-yellow-800">
    <FaEdit />
  </button>
</NavLink>

                  <button   onClick={() => deleteProduct(item._id)} className="text-red-600 hover:text-red-800">
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
