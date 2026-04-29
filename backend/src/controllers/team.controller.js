const Team = require("../models/Team");
const Referral = require("../models/Referral");
const User = require("../models/User");

exports.createTeam = async (req, res) => {
  try {
    const team = await Team.create(req.body);
    res.status(201).json(team);
  } catch (error) {
    res.status(500).json({
      message: "Create team failed",
      error: error.message,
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
      total,
    });
  } catch (error) {
    res.status(500).json({
      message: "Fetch teams failed",
      error: error.message,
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
      error: error.message,
    });
  }
};

exports.updateTeam = async (req, res) => {
  try {
    const team = await Team.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    res.json(team);
  } catch (error) {
    res.status(500).json({
      message: "Update failed",
      error: error.message,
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
      error: error.message,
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

    referrals.forEach((r) => {
      totalRef += r.referrals || 0;
      totalVisitors += r.visitors || 0;
      totalTYFCB += r.tyfcbValue || 0;
    });

    res.json({
      totalRef,
      totalVisitors,
      totalTYFCB,
    });
  } catch (error) {
    res.status(500).json({
      message: "Report failed",
      error: error.message,
    });
  }
};

exports.assignCaptain = async (req, res) => {
  try {
    const { teamId, userId } = req.body;

    if (!teamId || !userId) {
      return res.status(400).json({ message: "teamId & userId required" });
    }

    const team = await Team.findByIdAndUpdate(
      teamId,
      { captain: userId },
      { returnDocument: "after" },
    );

    res.json(team);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createMember = async (req, res) => {
  try {
    const { name, mobile } = req.body;

    if (!name || !mobile) {
      return res.status(400).json({ message: "All fields required" });
    }

    const existing = await User.findOne({ mobile });

    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ name, mobile });

    res.json(user);

  } catch (err) {
    res.status(500).json({
      message: "Create member failed",
      error: err.message
    });
  }
};

exports.addMember = async (req, res) => {
  try {
    const { teamId, userId } = req.body;

    const team = await Team.findById(teamId);

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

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

  } catch (err) {
    res.status(500).json({
      message: "Add member failed",
      error: err.message
    });
  }
};

exports.removeMember = async (req, res) => {
  try {
    const { teamId, userId } = req.body;

    const team = await Team.findById(teamId);

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    team.members = team.members.filter((m) => m.user.toString() !== userId);

    await team.save();

    res.json({
      message: "Member removed",
      data: team,
    });
  } catch (err) {
    res.status(500).json({
      message: "Remove member failed",
      error: err.message,
    });
  }
};

exports.updateMember = async (req, res) => {
  try {
    const { name, mobile } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.userId,
      { name, mobile },
      { returnDocument: "after" }
    );

    res.json(user);

  } catch (err) {
    res.status(500).json({
      message: "Update failed",
      error: err.message
    });
  }
};

exports.getTeamMembers = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id)
      .populate("members.user", "name mobile");

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    res.json(team.members);

  } catch (err) {
    res.status(500).json({
      message: "Fetch members failed",
      error: err.message
    });
  }
};

exports.getMembers = async (req, res) => {
  try {
    const team = await Team.findById(req.params.teamId).populate(
      "members.user",
      "name mobile",
    );

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    res.json(team.members);
  } catch (error) {
    res.status(500).json({
      message: "Fetch failed",
      error: error.message,
    });
  }
};

exports.createCaptain = async (req, res) => {
  try {
    const { name, mobile, email } = req.body;
    if (!name || !mobile || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }

    let user = await User.findOne({ mobile });
    if (user) {
      user.role = "CAPTAIN";
      await user.save();

      return res.json({
        message: "User upgraded to Captain",
        user,
      });
    }

    user = await User.create({
      name,
      mobile: mobile.trim(),
      email,
      role: "CAPTAIN",
    });

    res.status(201).json({
      message: "Captain created successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: "Create captain failed",
      error: error.message,
    });
  }
};
