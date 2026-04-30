const mongoose = require("mongoose");

const referralSchema = new mongoose.Schema(
  {
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: true,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    referrals: {
      type: Number,
      default: 0,
    },

    visitors: {
      type: Number,
      default: 0,
    },

    tyfcbValue: {
      type: Number,
      default: 0,
    },

    ask: {
      type: String,
      trim: true,
    },

    meeting: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Meeting",
    },
    week: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Referral", referralSchema);
