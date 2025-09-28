import Login_Service from "../services/Login_Service.js";
import jwt from "jsonwebtoken";
const login = async (req, res) => {
  // console.log(req.email)
  // res.status(200).send({ msg: "login controllers" })

  const userData = req.body;
  const user = await Login_Service(userData);
  // console.log("controllers", user[0].employee_email)
  if (!user[0].employee_email) {
    return res.json({ status: user.status, message: user.msg });
  }

  // console.log(user[0])
  const { employee_id, employee_email, active_employee, employee_role_id } =
    user[0];
  // console.log(employee_Role)
  const payload = {
    employee_id,
    employee_email,
    active_employee,
    employee_role_id,
  };

  // console.log(payload);
  // console.log(process.env.JWT_SECREET_KEY);

  const token = jwt.sign({ payload }, process.env.JWT_SECREET_KEY, {
    expiresIn: "1d",
  });
  // console.log("token ",token)

  return res.status(200).json({
    msg: "Success.",
    token: token,
  });
};

export default login;
