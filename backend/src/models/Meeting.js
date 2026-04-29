const mongoose = require("mongoose");

const meetingSchema = new mongoose.Schema({
  team: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  location: { type: String, required: true },
  createdBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
}
}, { timestamps: true });

module.exports = mongoose.model("Meeting", meetingSchema);