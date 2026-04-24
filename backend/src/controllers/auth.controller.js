const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.sendOtp = async (req, res) => {
  const { mobile } = req.body;

  const otp = "1234"; // mock (use SMS service)

  let user = await User.findOne({ mobile });

  if (!user) {
    user = await User.create({ mobile });
  }

  user.otp = otp;
  user.otpExpiry = Date.now() + 5 * 60 * 1000;
  await user.save();

  res.json({ message: "OTP Sent" });
};

exports.verifyOtp = async (req, res) => {
  const { mobile, otp } = req.body;

  const user = await User.findOne({ mobile });

  if (!user || user.otp !== otp) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  const token = jwt.sign({ id: user._id }, "SECRET", {
    expiresIn: "1d"
  });

  res.json({ token });
};