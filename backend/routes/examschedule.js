const express = require("express");
const router = express.Router();
const multer = require("multer");
const authMiddleware = require("../middleware/authMiddleware");
const ExamSchedule = require("../models/ExamSchedule");

// Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// GET
router.get("/", authMiddleware, async (req, res) => {
  try {
    const { department, semester, classSection } = req.query;
    const filter = {};
    if (department) filter.department = department;
    if (semester) filter.semester = semester;
    if (classSection) filter.classSection = classSection;

    const exams = await ExamSchedule.find(filter).sort({ createdAt: -1 });
    res.json(exams);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST
router.post("/", authMiddleware, upload.single("file"), async (req, res) => {
  if (req.user.role !== "staff") return res.status(403).json({ error: "Access denied" });

  const { title, description, department, semester, classSection, staffName } = req.body;
  try {
    const exam = await ExamSchedule.create({
      title,
      description,
      filePath: req.file.path,
      uploadedBy: req.user.id,
      department,
      semester,
      classSection,
      staffName,
    });
    res.json(exam);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete("/:id", authMiddleware, async (req, res) => {
  if (req.user.role !== "staff") return res.status(403).json({ error: "Access denied" });
  try {
    await ExamSchedule.findByIdAndDelete(req.params.id);
    res.json({ message: "Exam Schedule deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;