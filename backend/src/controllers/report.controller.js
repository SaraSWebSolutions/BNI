const Referral = require("../models/Referral");
const Meeting = require("../models/Meeting");
const Team = require("../models/Team");

exports.getReport = async (req, res) => {
  try {
    const { teamId, startDate, endDate } = req.query;

    if (!teamId || !startDate || !endDate) {
      return res.status(400).json({
        message: "Missing filters"
      });
    }

    const filter = {
      team: teamId,
      createdAt: {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      },
    };

    const referrals = await Referral.find(filter);

    let totalReferrals = 0;
    let totalVisitors = 0;
    let totalTYFCB = 0;

    const chartData = {};

    referrals.forEach(r => {
      totalReferrals += r.referrals || 0;
      totalVisitors += r.visitors || 0;
      totalTYFCB += r.tyfcbValue || 0;

      // const date = new Date(r.date).toDateString();
      const date = new Date(r.createdAt).toISOString().split("T")[0];

      if (!chartData[date]) {
        chartData[date] = {
          referrals: 0,
          visitors: 0,
          tyfcb: 0
        };
      }

      chartData[date].referrals += r.referrals || 0;
      chartData[date].visitors += r.visitors || 0;
      chartData[date].tyfcb += r.tyfcbValue || 0;
    });

    return res.json({
      totals: {
        totalReferrals,
        totalVisitors,
        totalTYFCB
      },
      chart: Object.keys(chartData).map(date => ({
        date,
        ...chartData[date]
      }))
    });

  } catch (err) {
    return res.status(500).json({
      message: "Report generation failed",
      error: err.message
    });
  }
};