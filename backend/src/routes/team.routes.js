const router = require("express").Router();

const auth = require("../middleware/auth.middleware");
const { authorizeRoles } = require("../middleware/role.middleware");

const {
  createTeam,
  getTeams,
  getTeamById,
  updateTeam,
  deleteTeam,
  assignCaptain,
  addMember,
  removeMember,
  createCaptain,
  getMembers,
  updateMember,
  createMember,
  getCaptains,
  getTeamMembers,
  updateCaptain,
  deleteCaptain,
  getAllTeams,
} = require("../controllers/team.controller");

// =======================
// CAPTAIN MANAGEMENT
// =======================
router.post("/captain-create", auth, authorizeRoles("ADMIN"), createCaptain);

router.get("/captains", auth, authorizeRoles("ADMIN", "CAPTAIN"), getCaptains);

router.post("/captain-create", auth, authorizeRoles("ADMIN"), createCaptain);

router.post("/assign-captain", auth, authorizeRoles("ADMIN"), assignCaptain);

router.put("/captain/:id", auth, authorizeRoles("ADMIN", "CAPTAIN"), updateCaptain);

router.delete("/captain/:id", auth, authorizeRoles("ADMIN", "CAPTAIN"), deleteCaptain);
// =======================
// TEAM CRUD
// =======================
router.get("/", auth, authorizeRoles("ADMIN", "CAPTAIN", "MEMBER"), getTeams);

router.post("/", auth, authorizeRoles("ADMIN", "CAPTAIN"), createTeam);

router.get("/team-dropdown", auth, authorizeRoles("ADMIN", "CAPTAIN", "MEMBER"), getAllTeams);

router.get(
  "/:id",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN", "MEMBER"),
  getTeamById,
);

router.put("/:id", auth, authorizeRoles("ADMIN", "CAPTAIN"), updateTeam);

router.delete("/:id", auth, authorizeRoles("ADMIN"), deleteTeam);

// =======================
// MEMBER MANAGEMENT
// =======================
router.post(
  "/member/create",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN"),
  createMember,
);

router.post("/add-member", auth, authorizeRoles("ADMIN", "CAPTAIN"), addMember);

router.post(
  "/member/remove-member",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN"),
  removeMember,
);

router.put(
  "/member/:userId",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN"),
  updateMember,
);

// =======================
// TEAM MEMBERS
// =======================
router.get(
  "/:id/members",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN", "MEMBER"),
  getTeamMembers,
);

module.exports = router;
