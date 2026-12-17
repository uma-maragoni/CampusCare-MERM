import express from "express";
import Complaint from "../models/Complaint.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();
router.use(protect);

router.post("/", async (req, res) => {
  try {
    const { title, description, category, location } = req.body;
    if (!title?.trim() || !description?.trim() || !category)
      return res.status(400).json({ message: "Title, description and category are required." });
    const complaint = await Complaint.create({
      title: title.trim(),
      description: description.trim(), 
      category,
      location: location?.trim() || "",
      student: req.user.id,
      status: "Pending",
      history: [{
        status: "Pending",
        note: "Complaint submitted successfully."
      }]
    });
    res.status(201).json({ complaint });
  } catch { res.status(400).json({ message: "Could not submit complaint. Check the fields." }); }
});

router.get("/", async (req, res) => {
  const filter = req.user.role === "admin" ? {} : { student: req.user.id };
  const complaints = await Complaint.find(filter).populate("student", "name email").sort({ createdAt: -1 });
  res.json({ complaints });
});
router.patch("/:id/status", adminOnly, async (req, res) => {
  try {
    const { status, adminNote = "" } = req.body;

    if (!["Pending", "In Progress", "Resolved"].includes(status))
      return res.status(400).json({ message: "Invalid status." });

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint)
      return res.status(404).json({ message: "Complaint not found." });

    complaint.status = status;
    complaint.adminNote = adminNote;

    complaint.history.push({
      status,
      note: adminNote || `Status changed to ${status}.`
    });

    await complaint.save();
    await complaint.populate("student", "name email");

    res.json({ complaint });
  } catch {
    res.status(400).json({ message: "Could not update complaint." });
  }
});

export default router;
