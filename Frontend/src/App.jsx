// src/App.jsx
import { Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./page/Dashboard";
import Products from "./page/Products";
import AddProduct from "./page/AddProduct";
import Sales from "./page/Sales";

import EditProduct from "./page/EditProduct";
import AddSale from "./page/AddSale";
import MonthlyReport from "./page/MonthlyReport";
import Rent from "./page/Rent";
import RentForm from "./page/Rent";
import RentList from "./page/RentList";
import Login from "./page/Login";

function App() {
  const location = useLocation();

  // hubi haddii path-ku yahay /login
  const isLoginPage = location.pathname === "/";

  return <>
      {!isLoginPage && <Sidebar />}
  <Routes>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/products" element={<Products />} />
    <Route path="/products/add-product" element={<AddProduct />} />
    <Route path="/sales/add-sale" element={<AddSale />} />
    <Route path="/sales" element={<Sales />} />
    <Route path="/products/edit/:id" element={<EditProduct />} />
    <Route path="/monthly-report" element={<MonthlyReport />} />
    <Route path="/rent" element={<RentForm />} />
    <Route path="/add-deen" element={<RentList />} />
    <Route path="/" element={<Login />} />


  </Routes>
  </>
}

export default App;
