import customerService from "../services/customerService.js";
// import checkIfCustomerExist from "../services/customerService.js";

const add_Customer = async (req, res) => {
  try {
    const data = req.body;
    // console.log(data)
    const { customer_email } = data;
    if (!customer_email) {
      return res.status(400).json({
        status: false,
        msg: "email is required.",
      });
    }
    const exist = await customerService.checkIfCustomerExist(customer_email);
    // console.log(exist);

    if (exist) {
      return res.status(409).json({
        status: false,
        msg: "Customer already exist",
      });
    }
    const {
      customer_phone_number,
      //email, fname,lname,phone_num,pass
      customer_added_date,
      customer_password,
      customer_first_name,
      customer_last_name,
      active_customer_status,
    } = data;
    if (
      !customer_email ||
      !customer_phone_number ||
      !customer_added_date ||
      !customer_password ||
      !customer_first_name ||
      !customer_last_name ||
      !active_customer_status
    ) {
      return res.status(400).json({
        status: false,
        msg: "All fields are reguired.",
      });
    }
    const customer = customerService.customerService(data);
    if (!customer) {
      return res.status(400).json({
        status: false,
        msg: "Fail to register customer.",
      });
    }

    return res.status(201).json({
      status: true,
      msg: "customer Added successfully.",
    });
  } catch (error) {
    console.error(error); // for debugging

    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error.",
    });
  }
};
const getAll = async (req, res) => {
  try {
    const users = await customerService.getAllCustomerService();
    if (!users) {
      return res.status(404).json({
        status: false,
        msg: "Users not found.",
      });
    }
    return res.status(200).json({
      status: true,
      msg: "user data is retrieved successfully.",
      data: users,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      status: true,
      msg: "Server Error",
    });
  }
};
const getSingle = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        status: false,
        msg: "User doesn't exist.",
      });
    }

    // console.log(id)

    const user = await customerService.getSingleCustomerService(id);
    if (!user) {
      return res.status(404).json({
        status: false,
        msg: "User Not Found.",
      });
    }

    return res.status(200).json({
      status: true,
      msg: "User fetched successfully.",
      data: user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: false,
      msg: "Server Error",
    });
  }
};
const UpdateController = async (req, res) => {
  try {
    const customer_email = req.body.customer_email;
    const data = req.body;
    const { id } = req.params;
    // console.log("data", data, "id:", id, "email:", customer_email);
    if (!id) {
      return res.status(404).json({
        status: false,
        msg: "User doesn't exist.",
      });
    }
    const exist = await customerService.checkIfCustomerExist(customer_email);
    // console.log(exist);

    if (exist) {
      return res.status(409).json({
        status: false,
        msg: "Customer already exist in another column.",
      });
    }
    const user = await customerService.UpdateService(data, id);
    if (!user) {
      return res.status(404).json({
        status: false,
        msg: "User Not Found.",
      });
    }
    return res.status(200).json({
      status: true,
      msg: "User Updated successfully.",
      data: user,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      status: false,
      msg: "Server Error",
    });
  }
};

const DeleteController = (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        status: false,
        msg: "User not found to Delete",
      });
    }

    const user = customerService.DeleteService(id);
    if (!user) {
      return res.status(404).json({
        status: false,
        msg: "User Not Found.",
      });
    }
    return res.status(200).json({
      status: true,
      msg: "User Deleted successfully.",
    });
  } catch (error) {
    console.log(error);
    res.status(200).json({
      status: false,
      msg: "Server Error ",
    });
  }
};
export default {
  add_Customer,
  getAll,
  getSingle,
  UpdateController,
  DeleteController,
};
