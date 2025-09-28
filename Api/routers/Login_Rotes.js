import express from 'express'
import login from '../controllers/Login_Controller.js';
import Check_User from '../middleware/middle_Ware.js';
const Login_route = express.Router();



Login_route.post("/login", login);


Login_route.get("/try", Check_User, (req,res) => {
  console.log(req.email)
  console.log(req.employee_Role);
  console.log(req.userId);
  console.log(req.employee_status);
  console.log("success")
  return res.send("good")
})
export default Login_route

