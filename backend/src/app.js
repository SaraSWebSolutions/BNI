const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", require("./routes/user.routes"));
app.use("/api/admin", require("./routes/admin.routes"));
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/team", require("./routes/team.routes"));
app.use("/api/meeting", require("./routes/meeting.routes"));
app.use("/api/referral", require("./routes/referral.routes"));
app.use("/api/report", require("./routes/report.routes"));
app.use("/api/attendance", require("./routes/attendance.routes"));

module.exports = app;