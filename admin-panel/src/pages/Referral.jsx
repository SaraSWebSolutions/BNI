import { useState, useEffect } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";

export default function Referral() {
  const [data, setData] = useState({});
  const [teams, setTeams] = useState([]);
  const [teamId, setTeamId] = useState("");
  const [week, setWeek] = useState("");
  const [filterWeek, setFilterWeek] = useState("");
  const [list, setList] = useState([]);

  const [loading, setLoading] = useState(false);

  /* ================= FETCH TEAMS ================= */
  useEffect(() => {
    API.get("/team")
      .then((res) => setTeams(res.data.data || []))
      .catch(() => setTeams([]));
  }, []);

  /* ================= SUBMIT ================= */
  const submit = async () => {
    if (!teamId || !week) return alert("Select team & week");

    try {
      setLoading(true);

      await API.post("/referral", {
        team: teamId,
        week: Number(week),
        referrals: Number(data.referrals || 0),
        visitors: Number(data.visitors || 0),
        tyfcbValue: Number(data.tyfcbValue || 0),
        ask: data.ask || "",
      });

      alert("Submitted Successfully");

      setData({});
      setWeek("");

      fetchList();
    } catch (err) {
      console.log(err);
      alert("Submit failed");
    } finally {
      setLoading(false);
    }
  };

  /* ================= FETCH LIST ================= */
  const fetchList = async () => {
    try {
      const res = await API.get("/referral", {
        params: {
          teamId: teamId || undefined,
          week: filterWeek || undefined,
        },
      });

      setList(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  /* ================= FILTER ================= */
  const applyFilter = () => {
    if (!filterWeek) {
      return alert("Select week");
    }
    fetchList();
  };

  /* ================= UI ================= */
  return (
    <div style={styles.page}>
      <BackButton title="Referral Entry" />

      {/* ================= FORM ================= */}
      <div style={styles.card}>
        <h2 style={styles.title}>Enter Weekly Data</h2>

        <select
          style={styles.input}
          value={week}
          onChange={(e) => setWeek(e.target.value)}
        >
          <option value="">Select Week</option>
          {[...Array(52)].map((_, i) => (
            <option key={i} value={i + 1}>
              Week {i + 1}
            </option>
          ))}
        </select>

        <input
          style={styles.input}
          placeholder="Referrals"
          value={data.referrals || ""}
          onChange={(e) => setData({ ...data, referrals: e.target.value })}
        />

        <input
          style={styles.input}
          placeholder="Visitors"
          value={data.visitors || ""}
          onChange={(e) => setData({ ...data, visitors: e.target.value })}
        />

        <input
          style={styles.input}
          placeholder="TYFCB Value"
          value={data.tyfcbValue || ""}
          onChange={(e) => setData({ ...data, tyfcbValue: e.target.value })}
        />

        <textarea
          style={styles.textarea}
          placeholder="Ask"
          value={data.ask || ""}
          onChange={(e) => setData({ ...data, ask: e.target.value })}
        />

        <select
          style={styles.input}
          value={teamId}
          onChange={(e) => setTeamId(e.target.value)}
        >
          <option value="">Select Team</option>
          {teams.map((t) => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
        </select>

        <button
          style={loading ? styles.disabledBtn : styles.button}
          onClick={submit}
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </div>

      {/* ================= FILTER + TABLE ================= */}
      <div style={styles.card}>
        {/* FILTER ROW */}
        <div style={styles.filterRow}>
          <select
            style={styles.filterSelect}
            value={filterWeek}
            onChange={(e) => setFilterWeek(e.target.value)}
          >
            <option value="">All Weeks</option>
            {[...Array(52)].map((_, i) => (
              <option key={i} value={i + 1}>
                Week {i + 1}
              </option>
            ))}
          </select>

          <button style={styles.filterBtn} onClick={applyFilter}>
            Filter
          </button>
        </div>

        {/* TABLE */}
        <div style={{ overflowX: "auto" }}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Week</th>
                <th>Team</th>
                <th>Ref</th>
                <th>Visitors</th>
                <th>TYFCB</th>
              </tr>
            </thead>

            <tbody>
              {list.length === 0 ? (
                <tr>
                  <td colSpan="4" style={styles.noData}>
                    No Data
                  </td>
                </tr>
              ) : (
                list.map((r) => (
                  <tr key={r._id}>
                    <td>{r.week}</td>
                    <td>{r.team?.name || "-"}</td>
                    <td>{r.referrals}</td>
                    <td>{r.visitors}</td>
                    <td>₹{r.tyfcbValue}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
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

  card: {
    maxWidth: 520,
    margin: "15px auto",
    background: "#fff",
    borderRadius: 12,
    padding: 16,
    border: "1px solid #e5e7eb",
  },

  title: {
    marginBottom: 10,
  },

  input: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    border: "1px solid #ddd",
  },

  textarea: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    border: "1px solid #ddd",
    minHeight: 70,
  },

  button: {
    width: "100%",
    padding: 12,
    background: "#2b1247",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },

  disabledBtn: {
    width: "100%",
    padding: 12,
    background: "#9ca3af",
    color: "#fff",
    border: "none",
    borderRadius: 8,
  },

  /* FILTER */
  filterRow: {
    display: "flex",
    gap: 10,
    marginBottom: 12,
  },

  filterSelect: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    border: "1px solid #ddd",
  },

  filterBtn: {
    padding: "10px 16px",
    background: "#2b1247",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },

  /* TABLE */
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "center",
  },

  noData: {
    padding: 10,
    color: "#888",
  },
};
