import mongoose from "mongoose";

const internSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  progress: { type: String, default: "Not Started" }
}, { timestamps: true });

export default mongoose.model("Intern", internSchema);
