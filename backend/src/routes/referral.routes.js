const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const { addReferral } = require("../controllers/referral.controller");

router.post("/", auth, addReferral);

module.exports = router;