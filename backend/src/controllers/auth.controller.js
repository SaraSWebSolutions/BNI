const User = require("../models/User");
const jwt = require("jsonwebtoken");
const{ generateOtp,getOtpExpiry } = require("../utils/otpService");

exports.sendOtp = async (req, res) => {
  console.log("BODY:", req.body);
  const { mobile } = req.body;

  let user = await User.findOne({ mobile });

  if (!user) {
    user = await User.create({ mobile });
  }

  const otp = generateOtp();

  user.otp = otp;
  user.otpExpiry = getOtpExpiry();

  await user.save();

  console.log("OTP:", otp); // 🔥 TEMP (remove in production)

  res.json({ message: "OTP sent successfully" });
};

exports.verifyOtp = async (req, res) => {
  const { mobile, otp } = req.body;

  const user = await User.findOne({ mobile });

  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  if (user.otp !== otp) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  if (user.otpExpiry < new Date()) {
    return res.status(400).json({ message: "OTP expired" });
  }

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET, 
    { expiresIn: "1d" }
  );

  res.json({ token });
};