// // controllers/dashboard.controller.js
// const Referral = require("../models/Referral");
// const Attendance = require("../models/Attendance");

// exports.getCaptainDashboard = async (req, res) => {
//   const { teamId } = req.query;

//   const referrals = await Referral.find({ team: teamId });

//   const attendance = await Attendance.find({ team: teamId });

//   const totalReferrals = referrals.reduce((a, b) => a + (b.referrals || 0), 0);
//   const totalVisitors = referrals.reduce((a, b) => a + (b.visitors || 0), 0);
//   const totalTYFCB = referrals.reduce((a, b) => a + (b.tyfcbValue || 0), 0);

//   const present = attendance.filter(a => a.status === "PRESENT").length;

//   const attendanceRate = attendance.length
//     ? (present / attendance.length) * 100
//     : 0;

//   res.json({
//     totalReferrals,
//     totalVisitors,
//     totalTYFCB,
//     attendanceRate
//   });
// };

// // JavaScript
// exports.getLeaderboard = async (req, res) => {
//     const data = await Referral.aggregate([
//       {
//         $group: {
//           _id: "$createdBy",
//           referrals: { $sum: "$referrals" }, // Ensure this field exists in your schema
//           visitors: { $sum: "$visitors" },   // Ensure this field exists in your schema
//           tyfcb: { $sum: "$tyfcbValue" }     // Ensure this field exists in your schema
//         }
//       },
//       { $sort: { tyfcb: -1 } }
//     ]);
  
//     res.json(data);
//   };