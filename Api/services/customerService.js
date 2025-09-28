import query from "../config/db_Config.js";
import bcrypt from 'bcrypt'

const checkIfCustomerExist = async (email) => {
  // console.log(email)

  const sql = "SELECT * FROM customer_identifier WHERE customer_email	 = ?";
    
  const exist = await query(sql, [email])
  // console.log(exist)
  return exist.length > 0
}

const customerService = async (data) => {
try {
  console.log(data);
  const {
    customer_email,
    customer_phone_number,
    customer_added_date,
    customer_password,
    customer_first_name,
    customer_last_name,
    active_customer_status,
  } = data;
  const salt = bcrypt.genSaltSync(10)
  const customer_hash = bcrypt.hashSync(customer_password, salt);
  const sql =
    "INSERT INTO customer_identifier (customer_email,customer_phone_number,customer_added_date,customer_hash) VALUES (?,?,?,?)";

  const result1 = await query(sql, [
    customer_email,
    customer_phone_number,
    customer_added_date,
    customer_hash,
  ]);
  // console.log(result1.insertId);
  const customer_id = result1.insertId
  const sql3 =
    "INSERT iNTO customer_info (customer_id,customer_first_name,customer_last_name,active_customer_status) VALUES (?,?,?,?)";
  const result3 = await query(sql3, [
    customer_id,
    customer_first_name,
    customer_last_name,
    active_customer_status
  ]);
} catch (error) {
  console.log(error)
  throw new Error("Error during adding customer.")
}

  return true;

}


const getAllCustomerService = async () => {
 try {
   const sql =
     "SELECT * FROM customer_identifier JOIN customer_info ON customer_identifier.customer_id = customer_info.customer_info_id";
  
   const [rows] = await query(sql);
   return rows


 } catch (error) {
  
 }


}
const getSingleCustomerService = async (id) => { 

  try {

     const sql =
       "SELECT * FROM customer_identifier JOIN customer_info ON customer_identifier.customer_id = customer_info.customer_info_id WHERE customer_identifier.customer_id =?";
    
    const [user] = await query(sql, [id]);
    return user
    
  } catch (error) {
    
  }
};


const UpdateService = async (data,id) => {
  try {
    // const incomingData = data;
    const customer_id = id;

    // const dataToUpdate = ['customer_email', 'customer_phone_number','customer_first_name','customer_last_name','active_customer_status'];
    const {
      customer_email,
      customer_phone_number,
      customer_first_name,
      customer_last_name,
      active_customer_status,
    } = data;
// console.log(data)
    const sql =
      "UPDATE customer_identifier ci JOIN customer_info cinfo ON ci.customer_id = cinfo.customer_id SET  ci.customer_email = ?, ci.customer_phone_number = ?, cinfo.customer_first_name = ?, cinfo.customer_last_name = ?, cinfo.active_customer_status = ? WHERE ci.customer_id = ?";

    const result = await query(sql, [
      customer_email,
      customer_phone_number,
      customer_first_name,
      customer_last_name,
      active_customer_status,
      customer_id,
    ]);

    return result;
    /*"data": {
    "customer_id": 7,
    "customer_email": "test@test.com",
    "": "555-555-5555",
    "": "2016-11-28T11:10:11.000Z",
    "customer_hash": "password",
    "customer_info_id": 4,
    "": "Melkias",
    "": "Teshoma",
    "": 1 */
  } catch (error) {
    console.log(error)
    return
  }
}
const DeleteService = async (id) => {
  try {
  
    const customer_id = id;
    // const sql =
    //   "DELETE  cinfo,ci FROM customer_identifier ci JOIN customer_info cinfo ON ci.customer_id = cinfo.customer_id WHERE ci.customer_id = ?";
  const sqlChild = "DELETE FROM customer_info WHERE customer_id = ?";
    const resultChild = await query(sqlChild, [customer_id]);
    const sqlParent = "DELETE FROM customer_identifier WHERE customer_id = ?";
    const resultParent = await query(sqlParent, [customer_id]);

   if (resultParent.affectedRows === 0) {
     return null; // No customer found
   }

   return resultParent; 
    return result;
  } catch (error) {
    console.log(error)
    return
  }
}

export default {
  checkIfCustomerExist,
  customerService,
  getAllCustomerService,
  getSingleCustomerService,
   UpdateService,
  DeleteService,
}