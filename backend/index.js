// index.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Import routes
const authRoutes = require("./routes/auth");
const notesRoutes = require("./routes/notes");
const manualRoutes = require("./routes/manual");
const timetableRoutes = require("./routes/timetable");
const questionBankRoutes = require("./routes/questionbank");
const syllabusRoutes = require("./routes/syllabus");
const examScheduleRoutes = require("./routes/examschedule");

// Connect routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/manual", manualRoutes);
app.use("/api/timetable", timetableRoutes);
app.use("/api/questionbank", questionBankRoutes);
app.use("/api/syllabus", syllabusRoutes);
app.use("/api/examschedule", examScheduleRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({ status: "API is running..." });
});

// MongoDB connection (v7+ compatible)
mongoose
  .connect(process.env.MONGO_URI)  // no need for extra options
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  });

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});