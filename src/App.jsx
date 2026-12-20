
import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";

import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./routes/ProtectedRoute";
import useAuthRefresh from "./hooks/useAuthRefresh";

import EmployeeListPage from "./pages/EmployeeListPage";
import AddEmployeePage from "./pages/AddEmployeePage";
import EditEmployeePage from "./pages/EditEmployeePage";
import ViewEmployeePage from "./pages/ViewEmployeePage";

import AddressListPage from "./pages/AddressListPage";
import AddAddressPage from "./pages/AddAddressPage";
import EditAddressPage from "./pages/EditAddressPage";
import ViewAddressPage from "./pages/ViewAddressPage";
import DashboardPage from "./pages/DashboardPage";
import MyProfilePage from "./pages/MyProfilePage";

function App() {
  useAuthRefresh();
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={
          <>
            <Navbar />
            <Outlet />
          </>
        }>

          <Route element={<ProtectedRoute role="employee" />}>
            <Route path="/profile" element={<MyProfilePage />} />
          </Route>

          <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/" element={<DashboardPage />} />
          
          <Route path="/employees" element={<EmployeeListPage />} />
          <Route path="/add" element={<AddEmployeePage />} />
          <Route path="/edit/:id" element={<EditEmployeePage />} />
          <Route path="/view/:id" element={<ViewEmployeePage />} />

          <Route path="/addresses" element={<AddressListPage />} />
          <Route path="/addresses/add" element={<AddAddressPage />} />
          <Route path="/addresses/edit/:id" element={<EditAddressPage />} />
          <Route path="/addresses/view/:id" element={<ViewAddressPage />} />
          </Route>
          
         
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
