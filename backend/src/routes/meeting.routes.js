const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const { 
    createMeeting,
    getMeetings,
    getMeetingById,
    updateMeeting,
    deleteMeeting,
    filterMeetings 
} = require("../controllers/meeting.controller");

const { authorizeRoles } = require("../middleware/role.middleware");

router.get("/", auth, authorizeRoles("ADMIN", "CAPTAIN", "MEMBER"),  getMeetings);

router.post("/", auth, authorizeRoles("ADMIN", "CAPTAIN"), createMeeting);

router.get("/filter", auth, authorizeRoles("ADMIN", "CAPTAIN", "MEMBER"), filterMeetings);

router.get("/:id", auth, authorizeRoles("ADMIN", "CAPTAIN", "MEMBER"), getMeetingById);
router.put("/:id", auth, authorizeRoles("ADMIN", "CAPTAIN"), updateMeeting);
router.delete("/:id", auth, authorizeRoles("ADMIN", "CAPTAIN"), deleteMeeting);

module.exports = router;