exports.addReferral = async (req, res) => {
  const data = req.body;

  const referral = await Referral.create({
    ...data,
    createdBy: req.user.id
  });

  res.json(referral);
};