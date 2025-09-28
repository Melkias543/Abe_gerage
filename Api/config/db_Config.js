import dotenv from 'dotenv'
dotenv.config()
import mysql2 from "mysql2";

const config = {
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  password: process.env.DB_PASS,
  // password: "Abegerage",
  connectionLimit: 10,
};




const connection = mysql2.createPool(config).promise();

const query = async (sql, params) => {
  try {
      const [rows, fields] = await connection.execute(sql, params);
      return rows;
  } catch (error) {
    console.log("Database connection is fail.",error)
  }

}

export default  query 