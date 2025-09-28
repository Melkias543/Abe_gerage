import express from 'express'
import customerController from '../controllers/customerController.js';
const customerRoute = express.Router();

customerRoute.post("/add_customer", customerController.add_Customer);
customerRoute.get("/get_all_customer", customerController.getAll);
customerRoute.get("/get_single_customer/:id", customerController.getSingle);
customerRoute.put("/update_customer/:id", customerController.UpdateController);
customerRoute.delete("/delete_customer/:id", customerController.DeleteController);

export default customerRoute

