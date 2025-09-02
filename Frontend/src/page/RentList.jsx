import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function RentForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    products: [],
    dateBorrowed: "",
    returnDate: "",
    status: "Borrowed",
    notes: "",
  });

  const [productItem, setProductItem] = useState({ name: "", quantity: 1 });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:3000/deen/${id}`).then((res) => setForm(res.data));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleProductChange = (e) => {
    setProductItem({ ...productItem, [e.target.name]: e.target.value });
  };

  const addProduct = () => {
    if (productItem.name && productItem.quantity) {
      setForm({ ...form, products: [...form.products, productItem] });
      setProductItem({ name: "", quantity: 1 });
    }
  };

  const removeProduct = (index) => {
    const updatedProducts = [...form.products];
    updatedProducts.splice(index, 1);
    setForm({ ...form, products: updatedProducts });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (id) {
      await axios.put(`http://localhost:3000/deen/${id}`, form);
    } else {
      await axios.post("http://localhost:3000/deencreate", form);
    }
    navigate("/");
  };

  return (
    <div className="p-4 ml-[250px]">
      <h2 className="text-2xl font-bold mb-4">{id ? "Edit Deen" : "Add New Deen"}</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 mb-6">
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} className="border p-2" required />
        <input type="text" name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} className="border p-2" />

        <div className="col-span-2 border p-4">
          <h4 className="font-semibold mb-2">Add Products</h4>
          <div className="flex gap-2 mb-2">
            <input type="text" name="name" placeholder="Product Name" value={productItem.name} onChange={handleProductChange} className="border p-2 w-full" />
            <input type="number" name="quantity" placeholder="Qty" value={productItem.quantity} onChange={handleProductChange} className="border p-2 w-20" />
            <button type="button" onClick={addProduct} className="bg-blue-500 text-white px-4 py-1 rounded">Add</button>
          </div>
          <ul className="list-disc pl-6">
            {form.products.map((item, index) => (
              <li key={index} className="flex justify-between items-center mb-1">
                {item.name} x{item.quantity}
                <button type="button" onClick={() => removeProduct(index)} className="text-red-500 ml-4">Remove</button>
              </li>
            ))}
          </ul>
        </div>

        <input type="date" name="dateBorrowed" value={form.dateBorrowed} onChange={handleChange} className="border p-2" required />
        <input type="date" name="returnDate" value={form.returnDate} onChange={handleChange} className="border p-2" />

        <select name="status" value={form.status} onChange={handleChange} className="border p-2">
          <option value="Borrowed">Borrowed</option>
          <option value="Returned">Returned</option>
        </select>
        <input type="text" name="notes" placeholder="Notes" value={form.notes} onChange={handleChange} className="border p-2" />

        <button type="submit" className="col-span-2 bg-green-600 text-white py-2 rounded">
          {id ? "Update Rent" : "Add Rent"}
        </button>
      </form>
    </div>
  );
}
