import customerService from "../services/customerService.js";
import employeeService from "../services/EmployesService.js";
// import  AddEmpolyee from "../services/EmployesService.js"

const add_Employes = async (req, res, next) => {
  const { employee_email } = req.body;
  // console.log(employee_email);
 if (employee_email === undefined) {
   return res.status(400).json({msg: "Email is undefined."});
 }
  // const employeeExist =   CheckIfEmplyeExist(employee_email);
  const userExist = await employeeService.CheckIfEmpolyeeExist(employee_email);

  if (userExist) {
    return res.status(400).json({ msg: " user already Exist." });
  }

  const employeesData = req.body;
 const {
   active_employee,
   employee_first_name,
   employee_last_name,
   employee_phone,
   empoyee_password,
   employee_Role,
  } = employeesData;
  if(!active_employee ||
   !employee_first_name ||
   !employee_last_name ||
   !employee_phone||
   !empoyee_password||
    !employee_Role) {
    return res.status(400).json({msg:"All fields are reguired."})
   }
  const newEmployee = employeeService.AddEmpolyee(employeesData);
  if (!newEmployee) {
  return res.status(409).json({msg:"Fail to register new employee"})
}
else{
  res.json({ msg: "Employees Added successfully." });
}
}

const getAllEmployees = async (req, res) => {

  

  try {
    const customer = await employeeService.getAllCustomerService();
    // if (!) {
    //   return res.status(404).json({
    //     status: false,
    //     msg: "customer Does'nt found.",
    //   });
    // }

    if (!customer || customer.length === 0) {
      return res.status(404).json({
        status: false,
        msg: "Customer not found",
      });
    }
    return res.status(200).json({
      status: true,
      msg: "customer retrieved successfully",
      data: customer,
    });
  } catch (error) {
    console.log(error)
    res.status(500).json({
      status: false,
      msg: "server Error.",
      error:error
    })
  }

};
const getSingleEmployee = async (req, res) => { 
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({
        status:false,
        msg: "Id is required."
      });
    }
    const employee = await employeeService.getSingleCustomerService(id);
    if (!employee || employee.length == 0) {
      return res.status(404).json({
        status: false,
        msg: "User not Found.",
      });
    }

    return res.status(200).json({
      status: true,
      msg: "Employee retrived succesfully.",
      data: employee,
    });
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      status: false,
      msg: "Server Error.",
      error:error
    })
  }

}
const updateEmployes = async (req, res) => {
try {
    const dataToUpdated = req.body;
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        status: false,
        msg: "Employee Id is required to update.",
      });
    }
    /*
     */
    const {
      employee_first_name,
      employee_last_name,
      employee_phone,
      employee_email,
      company_role_id,
      active_employee,
    } = dataToUpdated;
    const data = {
      employee_first_name,
      employee_last_name,
      employee_phone,
      employee_email,
      company_role_id,
      active_employee,
    };
    // console.log(dataToUpdated, id);
    const updatedEmployee = await employeeService.updateCustomerService(
      data,
      id
    );
    if (!updatedEmployee || updatedEmployee.length === 0) {
      return res.status(400).json({
        status: false,
        msg: "Fail to Update Employee.",
      });
    }

    return res.status(200).json({
      status: true,
      msg: "Employee Updated Succcessfully.",
      data: updatedEmployee,
    });
} catch (error) {
  console.log(error)
  return res.status(500).json({
    status: false,
    msg:"Server Error."
  })
}

}
const deleteEmployees = async (req,res) => {
  try {
    const { id } = req.params
    console.log(id)
    if (!id) {
      return res.status(404).json({
        status: false,
        msg: "User Id is required to delete."
      })
    }
//6397 6607 3828 7124
    const data = await  employeeService.deleteCustomerService(id);
    if (!data) {
     return res.status(400).json({
        status: false,
        msg:"Fail to delete employees."
      })
    }
    return res.status(200).json({
      status: true,
      msg: "Employee is deleted Successfully.",
      data:data
    })
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      status: false,
      msg:'Server Error.'
      
   }) 
  }
}



export default{ add_Employes, getAllEmployees, getSingleEmployee, updateEmployes,deleteEmployees};
