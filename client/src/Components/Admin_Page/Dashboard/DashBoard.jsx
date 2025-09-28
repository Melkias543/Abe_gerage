import React from "react";
import { Link, Outlet } from "react-router-dom";
import style from "./dashboard.module.css";
function DashBoard() {
  return (
    <div className={style.Dash_Containiar}>
      <div className={style.DashBoard}>
        <div className={style.Admin_menu}>
          <h1>Admin Menu</h1>
          <ul>
            <Link to="/dashboard">
              <li>Dashboard</li>
            </Link>

            <Link to="/dashboard/order">
              <li>Orders</li>
            </Link>
            <Link to="">
              <li>New Orders</li>
            </Link>
            <Link to="/dashboard/Add_Employee">
              <li>Add Employe</li>
            </Link>
            <Link to="/dashboard/employee_List">
              <li>Employees</li>
            </Link>
            <Link to="/dashboard/Add_Customer">
              <li>Add Customers</li>
            </Link>
            <Link to="/dashboard/Customer_List">
              <li>Customers</li>
            </Link>
            <Link to="">
              <li>Services</li>
            </Link>
            {/* <Link to="/dashboard/employees">
              <li>Employee List</li>
            </Link> */}
            {/* <Link to=''>
          </Link> */}
            {/* <li></li> */}
          </ul>
        </div>
      </div>
      <div className={style.outlet}>
        <Outlet />
      </div>
    </div>
  );
}

export default DashBoard;
