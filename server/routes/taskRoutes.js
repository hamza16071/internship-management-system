import express from "express";
import Task from "../models/Task.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth("admin"), async (req,res) => {
  try { const task = new Task(req.body); await task.save(); res.status(201).json(task); }
  catch(err){ res.status(400).json({ error: err.message }); }
});

router.get("/", auth(), async (req,res) => {
  try { 
    if (req.user.role === "admin") {
      const tasks = await Task.find().populate("assignedTo", "name email");
      return res.json(tasks);
    }
    const tasks = await Task.find({ assignedTo: req.user.id }).populate("assignedTo", "name email");
    res.json(tasks);
  } catch(err){ res.status(500).json({ error: err.message }); }
});

router.post("/:id/submit", auth("intern"), async (req,res) => {
  try{
    const { content, fileUrl } = req.body;
    const task = await Task.findById(req.params.id);
    if(!task) return res.status(404).json({ msg: "Task not found" });
    // allow submission even if assignedTo is single id
    if (task.assignedTo && task.assignedTo.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not assigned to you" });
    }
    task.submissions.push({ intern: req.user.id, content, fileUrl });
    await task.save();
    res.json(task);
  }catch(err){ res.status(400).json({ error: err.message }); }
});

export default router;
