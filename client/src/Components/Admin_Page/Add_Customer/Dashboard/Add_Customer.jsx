import React from 'react'
import style from './add_customer.module.css'
import { useState } from 'react';
import defaultAxios from '../../../../utils/axiosConfig';
function Add_Customer() {
  const [customer, setCustomer] = useState({
    customer_email: "",
    customer_phone_number: "",
    customer_added_date: new Date()
      .toISOString()
      .slice(0, 19)
      .replace("T", " "), 
    customer_password: "",
    customer_first_name: "",
    customer_last_name: "",
    active_customer_status: 1,
  });
  const [error, setError] = useState("")
  const handleOnchange = (event) => {

    // console.log(event.target.value)
    const { name, value } = event.target
    setCustomer(prev=>({...prev, [name]:value}))
  
  }
  


  // console.log(customer)
  const handleSubmit = async(e) => {
    e.preventDefault();

    try {

      const res = await defaultAxios.post("/add_customer", customer);
      console.log(res.data)
      if (!res.data.status) {
        console.log(res.data.msg)
      setError("Fails to add customer.");
      }
        alert(res.data.msg);
    } catch (error) {
      // console.log(error.response.data.msg || "Server Error")
      // console.log(error)
      setError(error.response.data.msg || "Server Error.");
    }
  }
  console.log(customer)
  return (
    <div className={style.AddEmployee}>
      <div className={style.AddEmployee_form_containi}>
        <h1> Add New Customer</h1>
        
                {error && <p className={style.error}>{error}</p>}
        
        <form
          onSubmit={handleSubmit}
          className={style.AddEmployee_form_containiar_form}
        >
          <input
            onChange={handleOnchange}
            name="customer_email"
            type="email"
            placeholder="Customer Email"
          />
          <input
            onChange={handleOnchange}
            name="customer_first_name"
            type="text"
            placeholder="Customer First Name"
          />
          <input
            onChange={handleOnchange}
            name="customer_last_name"
            type="text"
            placeholder="Customer Last Name"
          />
          <input
            onChange={handleOnchange}
            name="customer_phone_number"
            type="text"
            placeholder="Customer Phone(555-555-5555)"
          />

          <input
            onChange={handleOnchange}
            name="customer_password"
            type="password"
            placeholder="Employee Password"
          />
          <button type="submit"> Add Customer</button>
        </form>
      </div>
    </div>
  );
}

export default Add_Customer
