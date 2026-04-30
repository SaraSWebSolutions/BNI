import { useEffect, useState } from "react";
import API from "../api/axios";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { FiFilter } from "react-icons/fi"; // ✅ filter icon

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [report, setReport] = useState({
    totals: {
      totalReferrals: 0,
      totalVisitors: 0,
      totalTYFCB: 0,
      meetingCount: 0,
      teamCount: 0,
    },
    chart: [],
  });

  const [teams, setTeams] = useState([]);
  const [teamId, setTeamId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const navigate = useNavigate();

  /* ================= FETCH REPORT ================= */
  const fetchReport = async () => {
    try {
      const res = await API.get("/report/dashboard", {
        params: { teamId, startDate, endDate },
      });

      setReport(
        res.data || {
          totals: {
            totalReferrals: 0,
            totalVisitors: 0,
            totalTYFCB: 0,
            meetingCount: 0,
            teamCount: 0,
          },
          chart: [],
        }
      );
    } catch (err) {
      console.log("REPORT ERROR", err);
    }
  };

  /* ================= FETCH TEAMS ================= */
  const fetchTeams = async () => {
    try {
      const res = await API.get("/team/team-dropdown");

      const teamList = res.data.data || [];

      setTeams(teamList);

      if (teamList.length > 0) {
        setTeamId(teamList[0]._id);
      }
    } catch (err) {
      console.log("TEAM ERROR", err);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  useEffect(() => {
    if (teamId) {
      fetchReport();
    }
  }, [teamId, startDate, endDate]);

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h2 style={{ margin: 0 }}>Dashboard</h2>
          <p style={styles.subText}>Welcome {user?.role}</p>
        </div>

        {user?.role === "ADMIN" && (
          <button
            style={styles.button}
            onClick={() => navigate("/captain-create")}
          >
            + Create Captain
          </button>
        )}
      </div>

      {/* ================= FILTER UI ================= */}
      <div style={styles.card}>
        <div style={styles.filterRow}>
          {/* TEAM */}
          <select
            value={teamId}
            onChange={(e) => setTeamId(e.target.value)}
            style={styles.select}
          >
            <option value="">Select Team</option>
            {teams.map((t) => (
              <option key={t._id} value={t._id}>
                {t.name}
              </option>
            ))}
          </select>

          {/* FROM DATE */}
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={styles.dateInput}
          />

          {/* TO DATE */}
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            style={styles.dateInput}
          />

          {/* FILTER BUTTON */}
          <button style={styles.filterBtn} onClick={fetchReport}>
            <FiFilter />
          </button>
        </div>
      </div>

      {/* ================= KPI ================= */}
      <div style={styles.grid}>
        <Card title="Referrals" value={report.totals.totalReferrals} />
        <Card title="Visitors" value={report.totals.totalVisitors} />
        <Card title="TYFCB" value={report.totals.totalTYFCB} />
        <Card title="Meetings" value={report.totals.meetingCount} />
        <Card title="Teams" value={report.totals.teamCount} />
      </div>

      {/* ================= CHARTS ================= */}
      <div style={styles.chartGrid}>
        {/* PIE */}
        <div style={styles.card}>
          <h3 style={styles.title}>Conversion Rate</h3>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={[
                  {
                    name: "Visitors",
                    value: report.totals.totalVisitors,
                  },
                  {
                    name: "Pending",
                    value: Math.max(
                      report.totals.totalReferrals -
                        report.totals.totalVisitors,
                      0
                    ),
                  },
                ]}
                dataKey="value"
                outerRadius={90}
              >
                <Cell fill="#2b1247" />
                <Cell fill="#10b981" />
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>

          <p style={styles.centerText}>
            Conversion:{" "}
            {report.totals.totalReferrals
              ? (
                  (report.totals.totalVisitors /
                    report.totals.totalReferrals) *
                  100
                ).toFixed(2)
              : 0}
            %
          </p>
        </div>

        {/* BAR */}
        <div style={styles.card}>
          <h3 style={styles.title}>Daily Report</h3>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={report.chart}>
              <CartesianGrid stroke="#eee" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />

              <Bar dataKey="referrals" fill="#2b1247" />
              <Bar dataKey="visitors" fill="#10b981" />
              <Bar dataKey="tyfcb" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <Navbar />
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f6fa",
    padding: 16,
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  subText: {
    fontSize: 13,
    color: "#666",
  },

  button: {
    background: "#2b1247",
    color: "#fff",
    border: "none",
    padding: "10px 14px",
    borderRadius: 8,
    cursor: "pointer",
  },

  card: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },

  filterRow: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
    alignItems: "center",
  },

  select: {
    flex: 2,
    padding: 10,
    borderRadius: 8,
    border: "1px solid #ddd",
    minWidth: 160,
  },

  dateInput: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    border: "1px solid #ddd",
    minWidth: 140,
  },

  filterBtn: {
    padding: "10px 12px",
    background: "#2b1247",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
    gap: 12,
  },

  chartGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
  },

  title: {
    marginBottom: 10,
  },

  centerText: {
    textAlign: "center",
    marginTop: 10,
    fontWeight: 600,
  },
};

/* KPI CARD */
function Card({ title, value }) {
  return (
    <div style={styles.card}>
      <p style={{ fontSize: 12, color: "#666" }}>{title}</p>
      <h3>{value}</h3>
    </div>
  );
}