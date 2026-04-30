const Referral = require("../models/Referral");

exports.addReferral = async (req, res) => {
  try {
    const { team, referrals, visitors, tyfcbValue, ask, meeting, week } =
      req.body;

    if (!team) {
      return res.status(400).json({ message: "Team is required" });
    }

    const referral = await Referral.create({
      team,
      week,
      referrals: referrals || 0,
      visitors: visitors || 0,
      tyfcbValue: tyfcbValue || 0,
      ask: ask || "",
      meeting: meeting || null,
      createdBy: req.user.id,
    });

    res.status(201).json(referral);
  } catch (error) {
    res.status(500).json({
      message: "Failed to add referral",
      error: error.message,
    });
  }
};

exports.getReferrals = async (req, res) => {
  try {
    const { teamId, week } = req.query;

    let filter = {};

    if (teamId) {
      filter.team = teamId;
    }

    if (week) {
      filter.week = Number(week);
    }

    const referrals = await Referral.find(filter)
      .populate("team", "name")
      .sort({ week: 1, createdAt: -1 });

    res.json(referrals);
  } catch (err) {
    res.status(500).json({
      message: "Fetch failed",
      error: err.message,
    });
  }
};
