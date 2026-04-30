const User = require("../models/User");
const jwt = require("jsonwebtoken");
const { generateOtp, getOtpExpiry } = require("../utils/otpService");

// exports.sendOtp = async (req, res) => {
//   console.log("BODY:", req.body);
//   let { mobile } = req.body;

//   if (!mobile) {
//     return res.status(400).json({ message: "Mobile required" });
//   }

//   mobile = mobile.trim();

//   let user = await User.findOne({ mobile });
//   if (!user) {
//     user = new User({
//       mobile,
//       role: "ADMIN",
//     });
//   }

//   const otp = generateOtp();

//   user.otp = otp;
//   user.otpExpiry = getOtpExpiry();

//   await user.save();

//   console.log("OTP:", otp);

//   res.json({ message: "OTP sent successfully",
//     otp,
//    });
// };


exports.sendOtp = async (req, res) => {
  console.log("BODY:", req.body);

  let { mobile } = req.body;

  if (!mobile) {
    return res.status(400).json({ message: "Mobile required" });
  }

  mobile = mobile.trim();

  let user = await User.findOne({ mobile });

  if (!user) {
    user = new User({
      mobile,
      role: "ADMIN",
    });
  }

  const otp = generateOtp();

  user.otp = otp;
  user.otpExpiry = getOtpExpiry();

  await user.save();

  console.log("OTP:", otp);

  // ✅ SEND OTP TO FRONTEND (UI DISPLAY)
  return res.json({
    message: "OTP sent successfully",
    otp, // 🔥 IMPORTANT
  });
};
exports.verifyOtp = async (req, res) => {
  try {
    let { mobile, otp } = req.body;

    if (!mobile || !otp) {
      return res.status(400).json({ message: "Mobile and OTP required" });
    }

    mobile = mobile.trim();
    otp = otp.trim();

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

    user.otp = null;
    user.otpExpiry = null;

    await user.save();

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );
    return res.json({
      token,
      user: {
        id: user._id,
        mobile: user.mobile,
        role: user.role,
      },
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};
