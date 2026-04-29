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

  const [teamId, setTeamId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const navigate = useNavigate();

  const COLORS = ["#2b1247", "#10b981"];

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      const res = await API.get("/report/dashboard", {
        params: { teamId, startDate, endDate },
      });
      setReport(res.data || {
        totals: {
          totalReferrals: 0,
          totalVisitors: 0,
          totalTYFCB: 0,
          meetingCount: 0,
          teamCount: 0,
        },
        chart: [],
      });
    } catch (err) {
      console.log(err);
    }
  };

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

      {/* FILTER CARD */}
      <div style={styles.card}>
        <input
          placeholder="Team ID"
          value={teamId}
          onChange={(e) => setTeamId(e.target.value)}
          style={styles.input}
        />

        <div style={styles.row}>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={styles.input}
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            style={styles.input}
          />
        </div>

        <button style={styles.buttonFull} onClick={fetchReport}>
          Apply Filter
        </button>
      </div>

      {/* KPI GRID */}
      <div style={styles.grid}>
        <Card title="Referrals" value={report.totals.totalReferrals} />
        <Card title="Visitors" value={report.totals.totalVisitors} />
        <Card title="TYFCB" value={report.totals.totalTYFCB} />
        <Card title="Meetings" value={report.totals.meetingCount} />
        <Card title="Teams" value={report.totals.teamCount} />
      </div>

      {/* CHARTS */}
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
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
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

/* ================= CLEAN UI STYLES ================= */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f6fa",
    padding: 16,
    color: "#111",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  subText: {
    margin: 0,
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
    fontWeight: 600,
  },

  buttonFull: {
    width: "100%",
    background: "#2b1247",
    color: "#fff",
    border: "none",
    padding: 10,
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

  input: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    border: "1px solid #ddd",
    outline: "none",
  },

  row: {
    display: "flex",
    gap: 10,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
    gap: 12,
    marginBottom: 14,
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
      <p style={{ margin: 0, fontSize: 12, color: "#666" }}>{title}</p>
      <h3 style={{ margin: 0 }}>{value}</h3>
    </div>
  );
}