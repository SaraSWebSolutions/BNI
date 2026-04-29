const Attendance = require("../models/Attendance");

// mark attendance
exports.markAttendance = async (req, res) => {
  try {
    const { meetingId, teamId, attendees } = req.body;

    if (!attendees || typeof attendees !== "object") {
      return res.status(400).json({
        message: "attendees must be object",
      });
    }

    await Attendance.deleteMany({ meeting: meetingId });

    const data = Object.entries(attendees)
      .filter(([userId]) => userId && userId !== "0")
      .map(([userId, status]) => ({
        meeting: meetingId,
        team: teamId,
        user: userId,
        status: ["PRESENT", "ABSENT"].includes(status) ? status : "ABSENT",
      }));

    await Attendance.insertMany(data);

    res.json({ message: "Attendance saved" });
  } catch (err) {
    res.status(500).json({
      message: "Attendance failed",
      error: err.message,
    });
  }
};

// get attendance by meeting
exports.getAttendance = async (req, res) => {
  try {
    const data = await Attendance.find({
      meeting: req.params.meetingId,
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: "Fetch failed",
      error: err.message,
    });
  }
};
