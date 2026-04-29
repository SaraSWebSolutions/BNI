const Meeting = require("../models/Meeting");

exports.createMeeting = async (req, res) => {
  try {
    const { team, date, time, location } = req.body;

    if (!team || !date || !time || !location) {
      return res.status(400).json({ message: "All fields required" });
    }

    const meeting = await Meeting.create({
      team,
      date,
      time,
      location,
      createdBy: req.user.id,
    });

    return res.status(201).json(meeting);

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

    let filter = {};

    if (req.user.role === "CAPTAIN") {
      filter.createdBy = req.user.id;
    }

    const meetings = await Meeting.find(filter)
      .populate("team", "name")
      .skip(skip)
      .limit(limit)
      .sort({ date: -1 });

    const total = await Meeting.countDocuments(filter);

    res.json({
      data: meetings,
      total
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
    .populate("team");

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
      { returnDocument: "after" },
      { new: true }
    );

    res.json({
      message: "Updated successfully",
      data: updated
    });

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
      const start = new Date(startDate);
      const end = new Date(endDate);

      if (!isNaN(start) && !isNaN(end)) {
        filter.date = { $gte: start, $lte: end };
      }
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