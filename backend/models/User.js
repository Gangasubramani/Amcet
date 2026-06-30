const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },                  // matches frontend "name"
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["student", "staff"], required: true }, // student or staff
});

module.exports = mongoose.model("User", userSchema);