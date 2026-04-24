import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import studentRoutes from "./routes/studentRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/studentsDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/students", studentRoutes);

app.listen(5001, () => {
  console.log("Server running on 5001");
});