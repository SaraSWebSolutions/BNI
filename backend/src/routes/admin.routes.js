const router = require("express").Router();

const auth = require("../middleware/auth.middleware");
const allowRoles = require("../middleware/role.middleware");

const { getAdminDashboard } = require("../controllers/admin.controller");
const { createTeam, getTeams } = require("../controllers/team.controller");

router.get("/dashboard", auth,  getAdminDashboard);

router.post("/team", auth,  createTeam);
router.get("/team", auth,  getTeams);

module.exports = router;