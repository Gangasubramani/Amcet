const mongoose = require("mongoose");

const questionBankSchema = new mongoose.Schema({
  title: String,
  description: String,
  filePath: String,
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  department: { type: String, required: true },       // CSE, EEE, etc.
  semester: { type: String, required: true },         // 1,2,3...
  staffName: { type: String, required: true },
  classSection: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("QuestionBank", questionBankSchema);