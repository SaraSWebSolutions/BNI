import { useEffect, useState } from "react";
import API from "../api/axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { FiFilter } from "react-icons/fi";

import { getWeekRange, getMonthRange } from "../utils/dateFilters";
import BackButton from "../components/BackButton";

export default function Reports() {
  const [teams, setTeams] = useState([]);
  const [teamId, setTeamId] = useState("");
  const [data, setData] = useState(null);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [loading, setLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState("");

  /* ================= FETCH TEAMS ================= */
  useEffect(() => {
    API.get("/team")
      .then((res) => setTeams(res.data.data || []))
      .catch(() => setTeams([]));
  }, []);

  /* ================= FETCH REPORT ================= */
  const fetchReport = async (start = startDate, end = endDate) => {
    try {
      if (!teamId) return alert("Select team first");
      if (!start || !end) return alert("Select date range");

      setLoading(true);

      const res = await API.get("/report/dashboard", {
        params: { teamId, startDate: start, endDate: end },
      });

      setData(res.data);
    } catch (err) {
      console.log(err);
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  /* ================= WEEK ================= */
  const applyWeekly = () => {
    const { start, end } = getWeekRange();

    const s = start.toISOString().slice(0, 10);
    const e = end.toISOString().slice(0, 10);

    setStartDate(s);
    setEndDate(e);
    setActiveFilter("week");

    fetchReport(s, e);
  };

  /* ================= MONTH ================= */
  const applyMonthly = () => {
    const { start, end } = getMonthRange();

    const s = start.toISOString().slice(0, 10);
    const e = end.toISOString().slice(0, 10);

    setStartDate(s);
    setEndDate(e);
    setActiveFilter("month");

    fetchReport(s, e);
  };

  return (
    <div style={styles.page}>
      <BackButton title="Reports Dashboard" />

      {/* ================= FILTER CARD ================= */}
      <div style={styles.card}>

        {/* TOP ROW */}
        <div style={styles.filterRow}>

          {/* TEAM */}
          <select
            value={teamId}
            onChange={(e) => setTeamId(e.target.value)}
            style={styles.teamSelect}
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
            onChange={(e) => {
              setStartDate(e.target.value);
              setActiveFilter("");
            }}
            style={styles.dateInput}
          />

          {/* TO DATE */}
          <input
            type="date"
            value={endDate}
            onChange={(e) => {
              setEndDate(e.target.value);
              setActiveFilter("");
            }}
            style={styles.dateInput}
          />

          {/* FILTER ICON */}
          <button style={styles.filterBtn} onClick={fetchReport}>
                    <FiFilter />
                  </button>
        </div>

        {/* WEEK / MONTH */}
        <div style={styles.weekRow}>
          <button
            style={
              activeFilter === "week"
                ? styles.activeBtn
                : styles.secondaryBtn
            }
            onClick={applyWeekly}
          >
            This Week
          </button>

          <button
            style={
              activeFilter === "month"
                ? styles.activeBtn
                : styles.secondaryBtn
            }
            onClick={applyMonthly}
          >
            This Month
          </button>
        </div>
      </div>

      {/* ================= KPI ================= */}
      {data && (
        <div style={styles.kpiGrid}>
          <KPI title="Referrals" value={data.totals.totalReferrals} />
          <KPI title="Visitors" value={data.totals.totalVisitors} />
          <KPI title="TYFCB" value={`₹${data.totals.totalTYFCB}`} />
        </div>
      )}

      {/* LOADING */}
      {loading && <p style={styles.center}>Loading report...</p>}

      {/* ================= LINE ================= */}
      {data && (
        <div style={styles.card}>
          <h3>TYFCB Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data.chart}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="tyfcb" stroke="#2b1247" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* ================= BAR ================= */}
      {data && (
        <div style={styles.card}>
          <h3>Referrals vs Visitors</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data.chart}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="referrals" fill="#2b1247" />
              <Bar dataKey="visitors" fill="#a78bfa" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

/* KPI CARD */
function KPI({ title, value }) {
  return (
    <div style={styles.kpiCard}>
      <p style={{ margin: 0 }}>{title}</p>
      <h3 style={{ margin: 0 }}>{value}</h3>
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

  card: {
    maxWidth: 800,
    margin: "15px auto",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 16,
  },

  filterRow: {
    display: "flex",
    gap: 10,
    alignItems: "center",
    flexWrap: "wrap",
  },

  teamSelect: {
    flex: 2,
    minWidth: 180,
    padding: 10,
    borderRadius: 8,
    border: "1px solid #ddd",
  },

  dateInput: {
    flex: 1,
    minWidth: 140,
    padding: 10,
    borderRadius: 8,
    border: "1px solid #ddd",
  },

  filterBtn: {
    background: "#2b1247",
    color: "#fff",
    border: "none",
    padding: "10px 14px",
    borderRadius: 8,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  weekRow: {
    display: "flex",
    gap: 10,
    marginTop: 12,
  },

  activeBtn: {
    flex: 1,
    padding: 10,
    background: "#2b1247",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    fontWeight: 600,
    cursor: "pointer",
  },

  secondaryBtn: {
    flex: 1,
    padding: 10,
    background: "#e5e7eb",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },

  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 10,
    maxWidth: 800,
    margin: "15px auto",
  },

  kpiCard: {
    background: "#fff",
    padding: 12,
    borderRadius: 10,
    border: "1px solid #e5e7eb",
    textAlign: "center",
  },

  center: {
    textAlign: "center",
    marginTop: 20,
  },
};