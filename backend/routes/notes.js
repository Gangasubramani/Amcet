const express = require("express");
const router = express.Router();
const multer = require("multer");
const Note = require("../models/Note");
const authMiddleware = require("../middleware/authMiddleware");

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// GET all notes for a student (filtered)
router.get("/", authMiddleware, async (req, res) => {
  try {
    // student info
    const { department, semester, section } = req.user;

    const notes = await Note.find({
      department,
      semester,
      classSection: section,
    }).sort({ createdAt: -1 });

    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new note (staff only)
router.post("/", authMiddleware, upload.single("file"), async (req, res) => {
  if (req.user.role !== "staff")
    return res.status(403).json({ error: "Access denied" });

  const { title, description, department, semester, staffName, classSection } = req.body;
  const filePath = req.file.path;

  try {
    const note = await Note.create({
      title,
      description,
      filePath,
      uploadedBy: req.user.id,
      department,
      semester,
      staffName,
      classSection,
    });
    res.json(note);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE note (staff only)
router.delete("/:id", authMiddleware, async (req, res) => {
  if (req.user.role !== "staff")
    return res.status(403).json({ error: "Access denied" });

  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Note deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;