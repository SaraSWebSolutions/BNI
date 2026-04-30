const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const {
  addReferral,
  getReferrals,
} = require("../controllers/referral.controller");

router.post("/", auth, addReferral);
router.get("/", auth, getReferrals);

module.exports = router;
