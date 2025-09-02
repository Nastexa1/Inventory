import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaBox,
  FaShoppingCart,
  FaTruck,
  FaUsers,
} from "react-icons/fa";

export default function Dashboard() {
  const [totalProducts, setTotalProducts] = useState([]);
  const [recentSales, setRecentSales] = useState([]);

  const getTotalProducts = () => {
    axios
      .get("http://localhost:3000/getproduct")
      .then((res) => {
        setTotalProducts(res.data);
      })
      .catch((err) => {
        console.error("❌ Error fetching products:", err);
      });
  };


  const getRecentSales = () => {
    axios
      .get("http://localhost:3000/recentsales")
      .then((res) => {
        setRecentSales(res.data);
      })
      .catch((err) => {
        console.error("❌ Error fetching recent sales:", err);
      });
  };
  const fetchRents = async () => {
    const res = await axios.get("http://localhost:3000/deen");
    setRents(res.data);
  };

  useEffect(() => {
    getTotalProducts();
    getRecentSales();
    fetchRents();
  }, []);

  const stats = [
    {
      title: "Total Products",
      value: totalProducts.length,
      icon: <FaBox size={30} />,
    },
    {
      title: "Total Sales",
      value: recentSales.length,
      icon: <FaShoppingCart size={30} />,
    },
    {
      title: "Total Deen",
      value: recentSales.length,
      icon: <FaShoppingCart size={30} />,
    },
   
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 ml-[250px]">📊 Inventory Managment System</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ml-[250px]">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 flex items-center space-x-4 hover:shadow-lg transition"
          >
            <div className="text-black">{item.icon}</div>
            <div>
              <p className="text-gray-500 text-sm">{item.title}</p>
              <h3 className="text-2xl font-semibold">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* 🧾 Recent Sales */}
      <div className="mt-10 ml-[250px] bg-white rounded-xl shadow-md overflow-x-auto ">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-bold">🧾 Recent Sales</h2>
          <button className="text-blue-600 hover:underline cursor-pointer">See All</button>
        </div>
        <table className="min-w-full text-left">
          <thead>
            <tr className="bg-gray-900 text-white text-sm uppercase">
              <th className="p-4">#</th>
              <th className="p-4">Product</th>
              <th className="p-4">Amount ($)</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>
          <tbody>
            {recentSales.map((sale, index) => (
              <tr key={sale._id} className="border-b hover:bg-gray-50 transition">
                <td className="p-4">{index + 1}</td>
                <td className="p-4">{sale.productId?.productName || "N/A"}</td>
                <td className="p-4">${sale.totalPrice?.toFixed(2) || "0.00"}</td>
                <td className="p-4">
                  {sale.dateSold ? new Date(sale.dateSold).toISOString().split("T")[0] : "N/A"}
                </td>
              </tr>
            ))}
            {recentSales.length === 0 && (
              <tr>
                <td colSpan="4" className="p-4 text-center text-gray-500">No recent sales found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
