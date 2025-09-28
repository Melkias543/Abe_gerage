import express from "express";
const app = express();
import dotEnv from "dotenv";
const dotEnvConfig = dotEnv.config();
import cors from "cors";
import indexRoutes from "./routers/index.js";

app.use(cors());
app.use(express.json());

app.use("/api", indexRoutes);

const port = process.env.PORT;

app.listen(port, (err, res) => {
  if (err) {
    console.log(err)
  }
  console.log("Server set Up established at port :=>", port);
  // res.status(200).json({ msg: "Success" });
  // res.json({})
});
