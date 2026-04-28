const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const { getAdminDashboard } = require("../controllers/admin.controller");

router.get("/dashboard", auth, getAdminDashboard);

module.exports = router;