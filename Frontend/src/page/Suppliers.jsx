import React from "react";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";

const suppliers = [
  {
    id: 1,
    name: "SomFresh Company",
    phone: "0612345678",
    email: "info@somfresh.com",
    address: "Hodan, Muqdisho",
  },
  {
    id: 2,
    name: "Barwaaqo Traders",
    phone: "0623456789",
    email: "barwaaqo@gmail.com",
    address: "Bakaaraha, Muqdisho",
  },
];

export default function Suppliers() {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 ml-[270px]">🚚 Suppliers</h1>
        <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          <FaPlus /> Add Supplier
        </button>
      </div>

      <div className="bg-white shadow rounded overflow-x-auto ml-[250px]">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-900 text-white uppercase">
            <tr>
              <th className="p-4">#</th>
              <th className="p-4">Name</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Email</th>
              <th className="p-4">Address</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {suppliers.map((supplier, index) => (
              <tr key={supplier.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{index + 1}</td>
                <td className="p-4">{supplier.name}</td>
                <td className="p-4">{supplier.phone}</td>
                <td className="p-4">{supplier.email}</td>
                <td className="p-4">{supplier.address}</td>
                <td className="p-4 flex gap-2">
                  <button className="text-yellow-600 hover:text-yellow-800">
                    <FaEdit />
                  </button>
                  <button className="text-red-600 hover:text-red-800">
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
