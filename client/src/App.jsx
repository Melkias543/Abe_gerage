import { useState } from "react";
import Header from "./Components/header/Header";
import Footer from "./Components/footer/Footer";
import Home from "./pages/home/Home";
import About from "./pages/About/About";
import Contacts from "./pages/contacts/Contacts";
import { Route, Routes } from "react-router-dom";
import OurServices from "./pages/ourServices/OurServices";
import Login from "./pages/Login/Login";
import Order from "./pages/order/Order";
import DashBoard from "./Components/Admin_Page/Dashboard/DashBoard";
import AddEmployee from "./Components/Admin_Page/Add_employee/AddEmployee";
import Add_Customer from "./Components/Admin_Page/Add_Customer/Dashboard/Add_Customer";
import Add_vihicle from "./Components/Admin_Page/Add_vehicle/Add_vihicle";
import CustomerEdit from "./Components/Admin_Page/CustomerEdit/CustomerEdit";
import Edit_employee from "./Components/Admin_Page/Edit_Employe/Edit_employee";
import Customer_Profile from "./Components/Admin_Page/Customer_Profile/Customer_Profile";
import ServiceManage from "./Components/Admin_Page/ServiceManage/ServiceManage";
import employee from "../src/Api_Services/employee.jsx";
import CustomerList from "./Components/Admin_Page/CustomersList/CustomerList.jsx";
import EmployeeList from "./Components/Admin_Page/EmployeeList/EmployeeList.jsx";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contacts" element={<Contacts />}></Route>
        <Route path="/services" element={<OurServices />}></Route>
        <Route path="/login" element={<Login />}></Route>

        <Route path="/dashboard" element={<DashBoard />}>
          <Route
            path="/dashboard/Add_Employee"
            element={<AddEmployee />}
          ></Route>
          <Route path="/dashboard/order" element={<Order />}></Route>

          <Route
            path="/dashboard/Add_Customer"
            element={<Add_Customer />}
          ></Route>
          <Route
            path="/dashboard/Customer_List"
            element={<CustomerList />}
          ></Route>
          <Route
            path="/dashboard/employee_List"
            element={<EmployeeList />}
          ></Route>
          <Route
            path="/dashboard/Add_Vehicle"
            element={<Add_vihicle />}
          ></Route>
          <Route
            path="/dashboard/customer_edit"
            element={<CustomerEdit />}
          ></Route>
          <Route
            path="/dashboard/employee_edit"
            element={<Edit_employee />}
          ></Route>
          <Route
            path="/dashboard/customer_profile"
            element={<Customer_Profile />}
          ></Route>
          <Route
            path="/dashboard/service_Manage"
            element={<ServiceManage />}
          ></Route>

          <Route path="/dashboard/employees" element={<employee />}></Route>
        </Route>

        {/* <Route path="/register" element={<Register />}></Route> */}
      </Routes>

      <Footer />
    </>
  );
}

export default App;
