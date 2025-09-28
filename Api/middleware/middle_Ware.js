import jwt, { decode } from 'jsonwebtoken'
const Check_User = (req, res, next) => {
  const token = req.headers.authorization;
  // console.log("middl-Ware", token)
  
  if (!token) {
  return res.status(400).json({msg:"Token is not provided"})
  }
  // console.log(process.env.Jwt_SECREET_KEY);
  jwt.verify(token, process.env.Jwt_SECREET_KEY, (err, decode) => {
    if (err) {
      return res.status(400).json({msg:"Invalid token"})
    }
// console.log(decode.payload)
 const { employee_id, employee_email, active_employee, employee_role_id } =
   decode.payload;
    
    // console.log(employee_id, employee_email, active_employee);
    
    req.userId = employee_id;
    req.employee_Role = employee_role_id;
     req.email = employee_email;
     req.employee_status = active_employee;
     next();
  })
 
}


export default Check_User
