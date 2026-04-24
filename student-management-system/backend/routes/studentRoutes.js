import express from "express";
import mongoose from "mongoose";

const router = express.Router();

// schema
const studentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  course: String
});

const Student =
  mongoose.models.Student || mongoose.model("Student", studentSchema);
// CREATE
router.post("/", async (req, res) => {
  const student = new Student(req.body);
  await student.save();
  res.json(student);
});

// READ
router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const updated = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;