import React, { useEffect } from "react";
import style from "./register.module.css";
import { useState } from "react";
import defaultAxios from "../../../utils/axiosConfig";
function AddEmployee() {
  const [employee, setEmployee] = useState({
    employee_email: "",
    active_employee: 1,
    employee_first_name: "",
    employee_last_name: "",
    employee_phone: "",
    empoyee_password: "",
    employee_Role: null,
  });
  const [error, setError] = useState("");
  const onChange = (event) => {
    // console.log("object");
    // console.log(event.target.value);
    // console.log(event.target.name);
    const { name, value } = event.target;

    setEmployee((prev) => ({ ...prev, [name]: value }));
  };
  console.log(employee);
  useEffect(() => {
    onChange;
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await defaultAxios.post("/add_Employes", employee);
      console.log(response);
      console.log(response.data);
      if (response.status === 200) {
        alert(response.data.msg);
      }
      setError(error.response.data.msg);
    } catch (error) {
      console.log(error);
      setError(error.response.data.msg);
    }
  };
  // console.log(error);
  return (
    <div className={style.AddEmployee}>
      <div className={style.AddEmployee_form_containi}>
        <h1> Add New Employee</h1>
        {error && <p className={style.error}>{error}</p>}
        <form
          onSubmit={handleSubmit}
          className={style.AddEmployee_form_containiar_form}
        >
          <input
            onChange={onChange}
            name="employee_email"
            type="email"
            placeholder="Employee Email"
          />
          <input
            onChange={onChange}
            name="employee_first_name"
            type="text"
            placeholder="Employee First Name"
          />
          <input
            onChange={onChange}
            name="employee_last_name"
            type="text"
            placeholder="Employee Last Name"
          />
          <input
            onChange={onChange}
            name="employee_phone"
            type="text"
            placeholder="Employee Phone(555-555-5555)"
          />
          <select onChange={onChange} name="employee_Role" id="">
            <option value={null}>Select Role</option>
            <option value={1}>Employee</option>
            <option value={2}>Managers</option>
            <option value={3}>Admin</option>
          </select>
          <input
            onChange={onChange}
            type="password"
            name="empoyee_password"
            placeholder="Employee Password"
          />
          <button type="submit"> Add Employee</button>
        </form>
      </div>
    </div>
  );
}

export default AddEmployee;
