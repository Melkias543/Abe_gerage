
import express from 'express';
const routes = express.Router();
import install from '../controllers/install_controllers.js';

routes.get("/install", install);


export default routes;