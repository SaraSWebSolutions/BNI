const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    default: "",
  },
  mobile: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    default: "",
  },
  teamId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Team",
  },
  role: {
    type: String,
    enum: ["ADMIN", "CAPTAIN", "MEMBER"],
    default: "MEMBER ",
    trim: true,
  },
  otp: String,
  otpExpiry: Date,
});

module.exports = mongoose.model("User", userSchema);
