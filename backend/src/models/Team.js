const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({
  name: String,
  captain: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
});

module.exports = mongoose.model("Team", teamSchema);