const Meeting = require("../models/Meeting");
const Team = require("../models/Team");
const mongoose = require("mongoose");

exports.createMeeting = async (req, res) => {
  try {
    const { team, date, time, location } = req.body;

    if (!team || !date || !time || !location) {
      return res.status(400).json({ message: "All fields required" });
    }

    const teamDoc = await Team.findById(team);

    if (!teamDoc) {
      return res.status(404).json({ message: "Team not found" });
    }

    if (
      req.user.role === "CAPTAIN" &&
      teamDoc.captain.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: "Not your team" });
    }

    const meeting = await Meeting.create({
      team,
      date,
      time,
      location,
      createdBy: req.user.id,
    });

    res.status(201).json(meeting);

  } catch (error) {
    console.error("CREATE MEETING ERROR:", error);

    return res.status(500).json({
      message: "Create meeting failed",
      error: error.message
    });
  }
};

exports.getMeetings = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const {role, id: userId} = req.user;

    let filter = {};

    if (role === "ADMIN") {
      filter = {};
    } else if (role === "CAPTAIN") {
      filter = { createdBy: userId };
    } else if (role === "MEMBER") {
      const teams = await Team.find({ "members.user": userId });

      const teamIds = teams.map((t) => t._id);

      filter = { team: { $in: teamIds } };
    }

    const meetings = await Meeting.find(filter)
      .populate("team", "name")
      .skip(skip)
      .limit(limit)
      .sort({ date: -1 });

    const total = await Meeting.countDocuments(filter);

    res.json({
      data: meetings,
      total,
    });

  } catch (error) {
    res.status(500).json({
      message: "Fetch meetings failed",
      error: error.message
    });
  }
};

exports.getMeetingById = async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id)
    .populate("team", "name");

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    if (
      req.user.role === "CAPTAIN" &&
      meeting.createdBy.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: "Not your meeting" });
    }

    res.json(meeting);

  } catch (error) {
    res.status(500).json({
      message: "Fetch meeting failed",
      error: error.message
    });
  }
};

exports.updateMeeting = async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id);

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    if (
      req.user.role === "CAPTAIN" &&
      meeting.createdBy.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: "Not your meeting" });
    }

    const updated = await Meeting.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updated);
    alert("Meeting updated successfully");
    

  } catch (error) {
    res.status(500).json({
      message: "Update failed",
      error: error.message
    });
  }
};

exports.deleteMeeting = async (req, res) => {
  try {
    const meeting = await Meeting.findById(req.params.id);

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    if (
      req.user.role === "CAPTAIN" &&
      meeting.createdBy.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: "Not your meeting" });
    }

    await Meeting.findByIdAndDelete(req.params.id);

    res.json({ message: "Meeting deleted" });

  } catch (error) {
    res.status(500).json({
      message: "Delete failed",
      error: error.message
    });
  }
};

exports.filterMeetings = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const filter = {};

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    if (req.user.role === "CAPTAIN") {
      filter.createdBy = req.user.id;
    }

    const meetings = await Meeting.find(filter)
      .populate("team", "name")
      .sort({ date: -1 });

    res.json(meetings);

  } catch (error) {
    res.status(500).json({
      message: "Filter failed",
      error: error.message
    });
  }
};

exports.getMeetingReport = async (req, res) => {
  try {
    const { meetingId } = req.query;

    if (!meetingId) {
      return res.status(400).json({ message: "meetingId required" });
    }

    const meeting = await Meeting.findById(meetingId);

    if (!meeting) {
      return res.status(404).json({ message: "Meeting not found" });
    }

    if (
      req.user.role === "CAPTAIN" &&
      meeting.createdBy.toString() !== req.user.id
    ) {
      return res.status(403).json({ message: "Not your meeting" });
    }

    const referrals = await Referral.find({ meeting: meetingId });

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