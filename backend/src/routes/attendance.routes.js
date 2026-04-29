const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const allowRoles = require("../middleware/role.middleware");
const {
  markAttendance,
  getAttendance
} = require("../controllers/attendance.controller");

router.post("/",auth, markAttendance);
router.get("/:meetingId",auth,  getAttendance);

module.exports = router;