import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

export default function MonthlyReportWithChart() {
  const [data, setData] = useState([]);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    axios.get(`http://localhost:3000/monthlyreportchart?year=${year}`)
      .then(res => setData(res.data))
      .catch(err => console.error("❌ Error fetching monthly chart data", err));
  }, [year]);

  const handleYearChange = (e) => {
    setYear(e.target.value);
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg ml-[300px]">
      <h2 className="text-2xl font-bold mb-4 text-green-700">📈 Monthly Sales Report - {year}</h2>

      <div className="mb-4">
        <label className="font-medium mr-2">Filter by year:</label>
        <select value={year} onChange={handleYearChange} className="border px-3 py-1 rounded">
          <option value={2023}>2023</option>
          <option value={2024}>2024</option>
          <option value={2025}>2025</option>
        </select>
      </div>

      {/* CHART */}
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="totalSales" fill="#34D399" name="Total Items Sold" />
          <Bar dataKey="totalRevenue" fill="#60A5FA" name="Total Revenue ($)" />
        </BarChart>
      </ResponsiveContainer>

      {/* TABLE */}
      <div className="mt-10 overflow-x-auto">
        <h3 className="text-xl font-semibold mb-3 text-gray-800">📊 Monthly Sales Table</h3>
        <table className="min-w-full border border-gray-900 text-left">
          <thead className="bg-gray-900 text-white">
            <tr>
              <th className="px-4 py-2 border">📅 Month</th>
              <th className="px-4 py-2 border">🛒 Total Items Sold</th>
              <th className="px-4 py-2 border">💵 Total Revenue ($)</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{item.month}</td>
                <td className="px-4 py-2 border pl-5">{item.totalSales}</td>
                <td className="px-4 py-2 border">${Number(item.totalRevenue).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
