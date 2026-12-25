import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.routes.js";
import ConnectDB from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

ConnectDB();


/**
 * @description entry point of the backend application
 */

app.use("/api/auth", authRouter);



/**
 * @description health check route
 */

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
