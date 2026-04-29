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

import { getWeekRange, getMonthRange } from "../utils/dateFilters";
import BackButton from "../components/BackButton";

export default function Reports() {
  const [teams, setTeams] = useState([]);
  const [teamId, setTeamId] = useState("");
  const [data, setData] = useState(null);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    API.get("/team")
      .then((res) => setTeams(res.data.data || []))
      .catch(() => setTeams([]));
  }, []);

  const fetchReport = async (start = startDate, end = endDate) => {
    try {
      if (!teamId) return alert("Select team first");
      if (!start || !end) return alert("Select date range");

      setLoading(true);

      const res = await API.get("/report/dashboard", {
        params: {
          teamId,
          startDate: start,
          endDate: end,
        },
      });

      setData(res.data || {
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
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const applyWeekly = () => {
    const { start, end } = getWeekRange();

    const s = start.toISOString().slice(0, 10);
    const e = end.toISOString().slice(0, 10);

    setStartDate(s);
    setEndDate(e);

    fetchReport(s, e);
  };

  const applyMonthly = () => {
    const { start, end } = getMonthRange();

    const s = start.toISOString().slice(0, 10);
    const e = end.toISOString().slice(0, 10);

    setStartDate(s);
    setEndDate(e);

    fetchReport(s, e);
  };

  return (
    <div style={styles.page}>
      <BackButton title="Reports Dashboard" />

      {/* FILTER CARD */}
      <div style={styles.card}>
        <select
          style={styles.input}
          onChange={(e) => setTeamId(e.target.value)}
        >
          <option value="">Select Team</option>
          {teams.map((t) => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
        </select>

        <div style={styles.row}>
          <button style={styles.button} onClick={applyWeekly}>
            This Week
          </button>

          <button style={styles.secondaryBtn} onClick={applyMonthly}>
            This Month
          </button>
        </div>

        <input
          type="date"
          style={styles.input}
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />

        <input
          type="date"
          style={styles.input}
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />

        <button style={styles.primaryBtn} onClick={() => fetchReport()}>
          Generate Report
        </button>
      </div>

      {/* KPI CARDS */}
      {data && (
        <div style={styles.kpiGrid}>
          <div style={styles.kpiCard}>
            <h4>Referrals</h4>
            <p>{data?.totals?.totalReferrals || 0}</p>
          </div>

          <div style={styles.kpiCard}>
            <h4>Visitors</h4>
            <p>{data?.totals?.totalVisitors || 0}</p>
          </div>

          <div style={styles.kpiCard}>
            <h4>TYFCB</h4>
            <p>₹{data?.totals?.totalTYFCB || 0}</p>
          </div>
        </div>
      )}

      {/* LOADING */}
      {loading && <p style={styles.center}>Loading report...</p>}

      {/* LINE CHART */}
      {data && (
        <div style={styles.card}>
          <h3 style={styles.title}>TYFCB Trend</h3>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data?.chart || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="tyfcb" stroke="#2b1247" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* BAR CHART */}
      {data && (
        <div style={styles.card}>
          <h3 style={styles.title}>Referrals vs Visitors</h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data?.chart || []}>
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

/* ================= STYLES ================= */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f6fa",
    padding: 16,
    color: "#111",
  },

  card: {
    maxWidth: 800,
    margin: "15px auto",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 16,
  },

  input: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    border: "1px solid #ddd",
  },

  row: {
    display: "flex",
    gap: 10,
    marginBottom: 10,
  },

  button: {
    flex: 1,
    padding: 10,
    background: "#2b1247",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },

  secondaryBtn: {
    flex: 1,
    padding: 10,
    background: "#e5e7eb",
    color: "#111",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },

  primaryBtn: {
    width: "100%",
    padding: 12,
    background: "#2b1247",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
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
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 12,
    textAlign: "center",
  },

  title: {
    marginBottom: 10,
  },

  center: {
    textAlign: "center",
    marginTop: 20,
    color: "#666",
  },
};