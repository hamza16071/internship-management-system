import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  deadline: Date,
  status: { type: String, enum: ["pending","in-progress","completed"], default: "pending" },
  submissions: [{
    intern: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    content: String,
    fileUrl: String,
    submittedAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

export default mongoose.model("Task", taskSchema);
