import express from "express";
import Intern from "../models/Intern.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.post("/", auth("admin"), async (req,res) => {
  try { const intern = new Intern(req.body); await intern.save(); res.status(201).json(intern); }
  catch(err){ res.status(400).json({ error: err.message }); }
});

router.get("/", auth(), async (req,res) => {
  try{ const interns = await Intern.find(); res.json(interns); }
  catch(err){ res.status(500).json({ error: err.message }); }
});

router.put("/:id", auth("admin"), async (req,res) => {
  try{ const intern = await Intern.findByIdAndUpdate(req.params.id, req.body, { new:true }); res.json(intern); }
  catch(err){ res.status(400).json({ error: err.message }); }
});

router.delete("/:id", auth("admin"), async (req,res) => {
  try{ await Intern.findByIdAndDelete(req.params.id); res.json({ message: "Intern deleted" }); }
  catch(err){ res.status(500).json({ error: err.message }); }
});

export default router;
