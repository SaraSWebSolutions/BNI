// const router = require("express").Router();
// const auth = require("../middleware/auth.middleware");

// const {
//     createTeam,
//     getTeams,
//     getTeamById,
//     updateTeam,
//     deleteTeam,
//     assignCaptain,
//     addMember,
//     removeMember,
//     createCaptain,
//     getMembers,
//     updateMember,
//     createMember,
//     getTeamMembers
// } = require("../controllers/team.controller");

// import { protect } from "../middleware/authMiddleware.js";
// import { authorizeRoles } from "../middleware/roleMiddleware.js";

// router.get("/", auth, getTeams);
// router.post("/", auth, createTeam);

// router.get("/:id", auth, getTeamById);
// router.put("/:id", auth, updateTeam);
// router.delete("/:id", auth, deleteTeam);

// router.post("/create-captain", auth, createCaptain);
// router.post("/assign-captain", auth, assignCaptain);

// router.post("/member/create", auth, createMember)
// router.post("/add-member", auth, addMember);
// router.post("/member/remove-member", auth, removeMember);

// router.get("/:id/members", auth, getTeamMembers);
// router.get("/:id/members", auth, getMembers);
// router.put("/member/:userId", auth, updateMember);

// module.exports = router;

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
  getTeamMembers,
} = require("../controllers/team.controller");


// =======================
// TEAM CRUD
// =======================
router.get(
  "/",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN", "MEMBER"),
  getTeams
);

router.post(
  "/",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN"),
  createTeam
);

router.get(
  "/:id",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN", "MEMBER"),
  getTeamById
);

router.put(
  "/:id",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN"),
  updateTeam
);

router.delete(
  "/:id",
  auth,
  authorizeRoles("ADMIN"),
  deleteTeam
);


// =======================
// CAPTAIN MANAGEMENT
// =======================
router.post(
  "/captain-create",
  auth,
  authorizeRoles("ADMIN"),
  createCaptain
);

router.post(
  "/assign-captain",
  auth,
  authorizeRoles("ADMIN"),
  assignCaptain
);


// =======================
// MEMBER MANAGEMENT
// =======================
router.post(
  "/member/create",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN"),
  createMember
);

router.post(
  "/add-member",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN"),
  addMember
);

router.post(
  "/member/remove-member",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN"),
  removeMember
);

router.put(
  "/member/:userId",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN"),
  updateMember
);


// =======================
// TEAM MEMBERS
// =======================
router.get(
  "/:id/members",
  auth,
  authorizeRoles("ADMIN", "CAPTAIN", "MEMBER"),
  getTeamMembers
);

module.exports = router;