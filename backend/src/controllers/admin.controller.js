const Team = require("../models/Team");
const Meeting = require("../models/Meeting");
const Referral = require("../models/Referral");

exports.getAdminDashboard = async (req, res) => {
  const totalTeams = await Team.countDocuments();
  const totalMeetings = await Meeting.countDocuments();

  const referrals = await Referral.find();

  let totalReferrals = 0;
  let totalTYFCB = 0;

  const teamMap = {};

  referrals.forEach(r => {
    totalReferrals += r.referrals || 0;
    totalTYFCB += r.tyfcbValue || 0;

    const teamId = r.team.toString();

    if (!teamMap[teamId]) {
      teamMap[teamId] = 0;
    }

    teamMap[teamId] += r.tyfcbValue || 0;
  });

  // 🔥 Top team
  let topTeamId = null;
  let max = 0;

  for (let t in teamMap) {
    if (teamMap[t] > max) {
      max = teamMap[t];
      topTeamId = t;
    }
  }

  const topTeam = await Team.findById(topTeamId);

  res.json({
    totalTeams,
    totalMeetings,
    totalReferrals,
    totalTYFCB,
    topTeam: topTeam?.name || "N/A"
  });
};