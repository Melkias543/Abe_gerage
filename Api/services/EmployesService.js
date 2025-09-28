import query from "../config/db_Config.js";
import bcrypt from 'bcrypt'
const CheckIfEmpolyeeExist = async (userdata) => {
  // console.log("from service", userdata);
  const email = userdata;

  const sql = `SELECT * FROM employee WHERE employee_email = ?`;

  const exist = await query(sql, [email]);
  // console.log(exist)
  return exist.length > 0;
};

const AddEmpolyee = async (Data) => {
  // console.log(Data);
  const {
    employee_email,
    active_employee,
    employee_first_name,
    employee_last_name,
    employee_phone,
    empoyee_password,
    employee_Role,
  } = Data;

  const salt = bcrypt.genSaltSync(10)
  const hash = bcrypt.hashSync(empoyee_password, salt);
  console.log(hash)


  try {

  const sql = `INSERT INTO employee (employee_email,active_employee) VALUES(?,?)`;

  const result = await query(sql, [employee_email, active_employee]);

  // console.log(result.insertId);

  const Id = result.insertId;

  const sql1 = `INSERT INTO employee_info (employee_id,employee_first_name,employee_last_name,employee_phone) VALUES(?,?,?,?)`;

  const result1 = await query(sql1, [
    Id,
    employee_first_name,
    employee_last_name,
    employee_phone,
  ]);

  const sql2 = `INSERT INTO employee_pass (employee_id,employee_password_hashed) VALUES(?,?)`;

  const result2 = await query(sql2, [Id, hash]);

  const sql3 = `INSERT INTO employee_role (employee_id,company_role_id) VALUES(?,?)`;

  const result3 = await query(sql3, [Id, employee_Role]);

  } catch (error) {
    console.error("Error while adding employee:", error);
    throw error;
  }
  return true
};
const getAllCustomerService = async() => {

  
  try { 
    const sql =
      "SELECT * FROM employee E JOIN employee_info Einfo ON E.employee_id = Einfo.employee_id JOIN employee_role Erole ON E.employee_id =Erole.employee_id JOIN company_roles R ON Erole.company_role_id = R.company_role_id";
    
    const employee = await query(sql);
    if(!employee || employee.length === 0) {
      throw new Error("No employees found.");
    }
    return employee;

  } catch (error) {
    return error
  }


};
const getSingleCustomerService = async(employee_id) => {
  // employee_id = id
try {
  // const sql = "SELECT * FROM employee E JOIN employee_info Einfo ON E.employee_id = Einfo.employee_id JOIN employee_role Erole ON E.employee_id =Erole.employee_id WHERE E.employee_id =?";

  const sql =
    "SELECT * FROM employee E JOIN employee_info Einfo ON E.employee_id = Einfo.employee_id JOIN employee_role Erole  ON E.employee_id = Erole.employee_id JOIN company_roles R  ON Erole.company_role_id = R.company_role_id WHERE E.employee_id = ?";
  const [employee] = await query(sql, [employee_id]);
  if (!employee || employee.length === 0) { 
    return null
  }
  return employee
} catch (error) {
  console.log(error)
  return error
}  
};
const updateCustomerService = (data, employee_id) => {
  
  try {
    const { employee_first_name,
      employee_last_name,
      employee_phone,
      employee_email,
      company_role_id,
      active_employee, } = data
    console.log(data,id)
    const sql = `
  UPDATE employee emp
  JOIN employee_info em_info ON emp.employee_id = em_info.employee_id
  JOIN employee_role em_r ON emp.employee_id = em_r.employee_id
  SET emp.employee_email = ?, 
      emp.active_employee = ?, 
      em_info.employee_first_name = ?, 
      em_info.employee_last_name = ?, 
      em_info.employee_phone = ?, 
      em_r.company_role_id = ?
  WHERE emp.employee_id = ?`;


    const updatedEmployee = query(sql, [
      employee_email,
      active_employee,
      employee_first_name,
      employee_last_name,
      employee_phone,
      company_role_id,
      employee_id,
    ]);
    if (updatedEmployee.length === 0) {
      return null
    }
    return updatedEmployee
  } catch (error) {
    console.log(error)
    return
  };
}
const deleteCustomerService = async(employee_id) => {
  try {
    console.log(employee_id)
   const sql = "DELETE FROM employee_role WHERE employee_id = ?";
   const row1 = await query(sql, [employee_id]);

   const sql1 = "DELETE FROM employee_pass WHERE employee_id = ?";
   const row2 = await query(sql1, [employee_id]);

   const sql3 = "DELETE FROM employee_info WHERE employee_id = ?";
   const row3 = await query(sql3, [employee_id]);

   const sql4 = "DELETE FROM employee WHERE employee_id = ?";
   const row4 = await query(sql4, [employee_id]);

   if (row4.affectedRows === 0) {
     return null;
   }

 return {
   employee: row4,
   info: row1,
   pass: row2,
   role: row3,
 };
  } catch (error) {
    console.log(error)
    return
  }
};

export default { CheckIfEmpolyeeExist, AddEmpolyee,getAllCustomerService,getSingleCustomerService,updateCustomerService,deleteCustomerService };
