exports.createTeam = async (req, res) => {
  const { name, captain, members } = req.body;

  const team = await Team.create({ name, captain, members });

  res.json(team);
};

exports.getTeams = async (req, res) => {
  const teams = await Team.find().populate("captain members");
  res.json(teams);
};