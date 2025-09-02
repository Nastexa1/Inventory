import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function RentList() {
  const [rents, setRents] = useState([]);

  const fetchRents = async () => {
    const res = await axios.get("http://localhost:3000/deen");
    setRents(res.data);
  };

  useEffect(() => {
    fetchRents();
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/deen/${id}`);
    fetchRents();
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center ml-[250px]">
        <h2 className="text-2xl font-bold mb-4">Rent Management</h2>
        <Link to="/add-deen" className="bg-blue-500 text-white px-4 py-2 rounded">
          + Add Deen
        </Link>
      </div>

      <table className="w-[1100px] border ml-[250px]">
        <thead>
          <tr className="bg-gray-800 text-white">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Products</th>
            <th className="p-2 border">Borrowed</th>
            <th className="p-2 border">Return</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rents.map((rent) => (
            <tr key={rent._id}>
              <td className="pl-4 border">{rent.name}</td>
              <td className="p-1 border">
                {rent.products?.length > 0 ? (
                  <ul className="list-disc pl-4">
                    {rent.products.map((p, i) => (
                      <li key={i}>{p.name} x{p.quantity}</li>
                    ))}
                  </ul>
                ) : (
                  <span className="text-gray-500 italic">No products</span>
                )}
              </td>
              <td className=" border">{rent.dateBorrowed?.slice(0, 10)}</td>
              <td className=" border">{rent.returnDate?.slice(0, 10)}</td>
              <td className=" border">{rent.status}</td>
              <td className=" border space-x-2">
                <Link to={`/edit-deen/${rent._id}`} className="bg-yellow-500 text-white px-2 py-1 rounded">Edit</Link>
                <button onClick={() => handleDelete(rent._id)} className="bg-red-600 text-white px-2 py-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
