import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  company: String
}, { timestamps: true });

export default mongoose.model("Employee", employeeSchema);
