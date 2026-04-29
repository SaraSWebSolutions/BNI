const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  meeting: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Meeting",
    required: true
  },

  team: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Team",
    required: true
  },

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  status: {
    type: String,
    enum: ["PRESENT", "ABSENT"],
    default: "ABSENT"
  },
}, { timestamps: true });

module.exports = mongoose.model("Attendance", attendanceSchema);