const referralSchema = new mongoose.Schema({
  team: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
  referrals: Number,
  visitors: Number,
  tyfcbValue: Number,
  ask: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

module.exports = mongoose.model("Referral", referralSchema);