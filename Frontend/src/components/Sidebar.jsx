import React, { useState } from "react";
import {
  FaHome,
  FaBox,
  FaShoppingCart,
  FaTruck,
  FaUsers,
  FaChartBar,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: <FaHome />, path: "/dashboard" },
    { name: "Products", icon: <FaBox />, path: "/products" },
    { name: "Sales", icon: <FaShoppingCart />, path: "/sales" },
    { name: "Rent", icon: <FaTruck />, path: "/rent" },
    { name: "Reports", icon: <FaChartBar />, path: "/monthly-report" },
    { name: "Logout", icon: <FaSignOutAlt />, path: "/" },
  ];

  return (
    <>
      {/* Mobile toggle button */}
      <div className="md:hidden p-4 bg-gray-800 text-white flex justify-between items-center">
        <h1 className="text-xl font-bold">Inventory</h1>
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full bg-gray-900 text-white w-64 p-6 space-y-6 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform duration-300 ease-in-out z-50`}
      >
        <h1 className="text-3xl font-bold mb-10">📦 Inventory</h1>
        <nav className="flex flex-col space-y-4">
          {menuItems.map((item, index) => (
            <NavLink
              to={item.path}
              key={index}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded hover:bg-gray-700 transition ${
                  isActive ? "bg-gray-700 font-semibold" : ""
                }`
              }
              onClick={() => setIsOpen(false)} // close on mobile click
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-md">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40 md:hidden"
          onClick={() => setIsOpen(true)}
        />
      )}
    </>
  );
};

export default Sidebar;
