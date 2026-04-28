const Referral = require("../models/Referral");

exports.addReferral = async (req, res) => {
  try {
    const {
      team,
      referrals,
      visitors,
      tyfcbValue,
      ask,
      meeting,
      date
    } = req.body;


    if (!team) {
      return res.status(400).json({ message: "Team is required" });
    }

    const referral = await Referral.create({
      team,
      referrals: referrals || 0,
      visitors: visitors || 0,
      tyfcbValue: tyfcbValue || 0,
      ask: ask || "",
      meeting: meeting || null,
      date: date || Date.now(),
      createdBy: req.user.id
    });

    res.status(201).json(referral);

  } catch (error) {
    res.status(500).json({
      message: "Failed to add referral",
      error: error.message
    });
  }
};