import express from 'express';
import routes from "./install_router.js"
import employesRoutes from './employeeRotes.js';
import Login_route from './Login_Rotes.js';
import customerRoute from './customerRoutes.js';
const indexRoutes = express.Router();

indexRoutes.use(routes);
indexRoutes.use(employesRoutes)
indexRoutes.use(Login_route);
indexRoutes.use(customerRoute);



export default indexRoutes;



