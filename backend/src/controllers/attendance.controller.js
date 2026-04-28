const Attendance = require("../models/Attendance");

exports.markAttendance = async (req, res) => {
  const { team, meeting, user, status } = req.body;

  const data = await Attendance.findOneAndUpdate(
    { team, meeting, user },
    { status },
    { upsert: true, returnDocument: "after" }
  );

  res.json(data);
};