import React from 'react'
import style from './customer_edit.module.css'
function CustomerEdit() {
  return (
    <div>
      <div className={style.AddEmployee}>
        <div className={style.AddEmployee_form_containi}>
          <h1>Edit: UserName</h1>
          <h4>
            Custumer Email: <span>melkias@ap.gmaol.com</span>
          </h4>
          <form className={style.AddEmployee_form_containiar_form}>
            <input type="email" placeholder="First name " />
            <input type="text" placeholder="Last Name" />
            <input type="text" placeholder="Employee Phone(555-555-5555)" />
            <input type="password" placeholder="Employee Password" />
            <label className={style.labels}>
              <input type="checkbox" name="customerStatus" value="active" />
              <span>Is Active Customer</span>
            </label>

            <button type="submit"> Update</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CustomerEdit

