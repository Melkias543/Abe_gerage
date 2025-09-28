
import express from "express"
import employessControllers from "../controllers/employessControllers.js";
const employesRoutes = express.Router();

employesRoutes.post("/add_Employes", employessControllers.add_Employes);
employesRoutes.get("/get_All_Employes", employessControllers.getAllEmployees);
employesRoutes.get("/get_Single_Employes/:id", employessControllers.getSingleEmployee);
employesRoutes.put("/update_Employes/:id", employessControllers.updateEmployes);
employesRoutes.delete("/delete_Employes/:id", employessControllers.deleteEmployees);


export default employesRoutes;