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

router.post("/", auth, createMeeting);
router.get("/", auth, getMeetings);
router.get("/filter", auth, filterMeetings);

router.get("/:id", auth, getMeetingById);
router.put("/:id", auth, updateMeeting);
router.delete("/:id", auth, deleteMeeting);

module.exports = router;