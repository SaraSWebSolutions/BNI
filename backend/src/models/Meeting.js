const meetingSchema = new mongoose.Schema({
  team: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
  date: Date,
  attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  visitors: Number,
  thankYouValue: Number
});

module.exports = mongoose.model("Meeting", meetingSchema);