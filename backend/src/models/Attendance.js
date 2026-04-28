const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  team: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
  meeting: { type: mongoose.Schema.Types.ObjectId, ref: "Meeting" },

  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

  status: {
    type: String,
    enum: ["PRESENT", "ABSENT", "LATE"],
    default: "ABSENT"
  },

  checkInTime: Date
}, { timestamps: true });

module.exports = mongoose.model("Attendance", attendanceSchema);