exports.createMeeting = async (req, res) => {
  const { team, date } = req.body;

  const meeting = await Meeting.create({ team, date });

  res.json(meeting);
};