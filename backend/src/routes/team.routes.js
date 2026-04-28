const router = require("express").Router();
const auth = require("../middleware/auth.middleware");

const {
    createTeam,
    getTeams,
    getTeamById,
    updateTeam,
    deleteTeam,
    assignCaptain,
    addMember,
    removeMember,
    createCaptain
} = require("../controllers/team.controller");

router.get("/", auth, getTeams);
router.post("/", auth, createTeam);

router.get("/:id", auth, getTeamById);
router.put("/:id", auth, updateTeam);
router.delete("/:id", auth, deleteTeam);

router.post("/assign-captain", auth, assignCaptain);
router.post("/add-member", auth, addMember);
router.post("/remove-member", auth, removeMember);
router.post("/create-captain", auth, createCaptain);

module.exports = router;