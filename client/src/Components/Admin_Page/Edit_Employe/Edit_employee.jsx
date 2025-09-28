import React from 'react'
import style from './edit_employee.module.css'
function Edit_employee() {
  return (
    <div>
      <div className={style.AddEmployee}>
        <div className={style.AddEmployee_form_containi}>
          <h1>Edit: EmployeeName</h1>
          <h4>
            Custumer Email: <span>melkias@ap.gmaol.com</span>
          </h4>
          <form className={style.AddEmployee_form_containiar_form}>
            <input type="email" placeholder="First name " />
            <input type="text" placeholder="Last Name" />
            <input type="text" placeholder="Employee Phone(555-555-5555)" />
            <input type="text" placeholder="Employee Password" />

            <select name="" id="">
              <option value="employee">Employee</option>
              <option value="managers">Managers</option>
              <option value="admin">Admin</option>
            </select>
            <label className={style.labels}>
              <input type="checkbox" name="customerStatus" value="active" />
              <span>Is Active Employee</span>
            </label>

            <button type="submit"> Update</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Edit_employee
