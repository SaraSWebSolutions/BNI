const Team = require("../models/Team");
const Referral = require("../models/Referral");

exports.createTeam = async (req, res) => {
  try {
    const team = await Team.create(req.body);
    res.status(201).json(team);
  } catch (error) {
    res.status(500).json({
      message: "Create team failed",
      error: error.message
    });
  }
};

exports.getTeams = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const teams = await Team.find()
      .populate("captain", "name")
      .populate("members.user")
      .skip(skip)
      .limit(limit);

    const total = await Team.countDocuments();

    res.json({
      data: teams,
      total
    });

  } catch (error) {
    res.status(500).json({
      message: "Fetch teams failed",
      error: error.message
    });
  }
};

exports.getTeamById = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id)
    .populate("captain", "name mobile")
    .populate("members", "name mobile")
    .populate("members.user", "name mobile");
  

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    res.json(team);

  } catch (error) {
    res.status(500).json({
      message: "Fetch failed",
      error: error.message
    });
  }
};

exports.updateTeam = async (req, res) => {
  try {
    const team = await Team.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        returnDocument: "after",
        runValidators: true
      }
    );

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    res.json(team);

  } catch (error) {
    res.status(500).json({
      message: "Update failed",
      error: error.message
    });
  }
};

exports.deleteTeam = async (req, res) => {
  try {
    const team = await Team.findByIdAndDelete(req.params.id);

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    res.json({ message: "Team deleted" });

  } catch (error) {
    res.status(500).json({
      message: "Delete failed",
      error: error.message
    });
  }
};

exports.getTeamReport = async (req, res) => {
  try {
    const { teamId } = req.query;

    if (!teamId) {
      return res.status(400).json({ message: "teamId required" });
    }

    const referrals = await Referral.find({ team: teamId });

    let totalRef = 0;
    let totalVisitors = 0;
    let totalTYFCB = 0;

    referrals.forEach(r => {
      totalRef += r.referrals || 0;
      totalVisitors += r.visitors || 0;
      totalTYFCB += r.tyfcbValue || 0;
    });

    res.json({
      totalRef,
      totalVisitors,
      totalTYFCB
    });

  } catch (error) {
    res.status(500).json({
      message: "Report failed",
      error: error.message
    });
  }
};

exports.assignCaptain = async (req, res) => {
  const { teamId, userId } = req.body;

  const team = await Team.findByIdAndUpdate(
    teamId,
    {
      captain: userId
    },
    { returnDocument: "after" }
  );

  res.json(team);
};

exports.addMember = async (req, res) => {
  const { teamId, userId } = req.body;

  const team = await Team.findById(teamId);

  // prevent duplicate
  const exists = team.members.find(
    m => m.user.toString() === userId
  );

  if (exists) {
    return res.status(400).json({ message: "Already a member" });
  }

  team.members.push({
    user: userId,
    role: "MEMBER"
  });

  await team.save();

  res.json(team);
};

exports.removeMember = async (req, res) => {
  const { teamId, userId } = req.body;

  const team = await Team.findById(teamId);

  team.members = team.members.filter(
    m => m.user.toString() !== userId
  );

  await team.save();

  res.json(team);
};

exports.createCaptain = async (req, res) => {
  try {
    const { name, mobile, email } = req.body;
    if (!name || !mobile || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Optionally, check if user already exists
    const existing = await User.findOne({ mobile });
    if (existing) {
      return res.status(409).json({ message: "Captain already exists" });
    }

    const captain = new User({
      name,
      mobile,
      email,
      role: "captain"
    });

    await captain.save();

    res.status(201).json({ message: "Captain created", captain });
  } catch (error) {
    res.status(500).json({ message: "Create captain failed", error: error.message });
  }
};
