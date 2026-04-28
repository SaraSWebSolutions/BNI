const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  mobile: { type: String, required: true },
  otp: String,
  otpExpiry: Date

});

module.exports = mongoose.model("User", userSchema);