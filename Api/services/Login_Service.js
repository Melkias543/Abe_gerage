import query from "../config/db_Config.js"
import bcrypt from 'bcrypt'

const Login_Service = async(userData) => {
  // console.log(req.email)
  const { employee_email, empoyee_password } = userData;
  

  try {
    const sql = `SELECT * FROM employee 
INNER JOIN employee_pass ON employee.employee_id = employee_pass.employee_id
INNER JOIN employee_role ON employee.employee_id = employee_role.employee_id
WHERE employee.employee_email = ? 
LIMIT 10
`;

    const row = await query(sql, [employee_email]);
      // console.log(row[0]?.employee_password_hashed);

    if (row?.length === 0) {
      const data = {
        status: 400,
        msg: "User Doesn't exist Whith this Email"
      }
      return data
    }

 const isMatch = await bcrypt.compare(
   empoyee_password,
   row[0]?.employee_password_hashed
 );
      if (!isMatch) {
       const data = {
         status: 401,
         msg: "Wrong password.",
       };
       return data;
}

    return row;
  
  } catch (error) {
    console.log(error)
    return res.status(500).json({msg:"Server Error"})
  }
}


export default Login_Service