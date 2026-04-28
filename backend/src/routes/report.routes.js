const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const { getReport } = require("../controllers/report.controller");

router.get("/dashboard", auth, getReport);

module.exports = router;