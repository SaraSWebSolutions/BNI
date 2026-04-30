import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";
import { useAuth } from "../context/AuthContext";
import { FiFilter } from "react-icons/fi";

export default function MeetingList() {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [page, setPage] = useState(1);
  const limit = 5;

  const [isFiltered, setIsFiltered] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();

  /* ================= FETCH ================= */
  const fetchMeetings = async () => {
    try {
      setLoading(true);

      const res = await API.get("/meeting", {
        params: { page, limit },
      });

      setMeetings(res.data?.data || []);
    } catch (err) {
      console.log(err);
      setMeetings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isFiltered) fetchMeetings();
  }, [page, isFiltered]);

  /* ================= FILTER ================= */
  const filterMeetings = async () => {
    if (!startDate || !endDate) {
      return alert("Select both dates");
    }

    try {
      setLoading(true);

      const res = await API.get("/meeting/filter", {
        params: { startDate, endDate },
      });

      setMeetings(res.data || []);
      setIsFiltered(true);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const resetFilter = () => {
    setIsFiltered(false);
    setStartDate("");
    setEndDate("");
    setPage(1);
    fetchMeetings();
  };

  /* ================= DELETE ================= */
  const deleteMeeting = async (id) => {
    if (!window.confirm("Delete this meeting?")) return;

    try {
      await API.delete(`/meeting/${id}`);
      fetchMeetings();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <BackButton title="Meetings" />

        {(user.role === "ADMIN" || user.role === "CAPTAIN") && (
          <button
            style={styles.primaryBtn}
            onClick={() => navigate("/meeting/create")}
          >
            + Create Meeting
          </button>
        )}
      </div>

      {/* ================= FILTER UI ================= */}
      <div
        style={{
          ...styles.filterCard,
          ...(window.innerWidth < 500 ? styles.filterCardMobile : {}),
        }}
      >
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

        {/* FILTER ICON */}
        <button style={styles.filterBtn} onClick={filterMeetings}>
          <FiFilter />
        </button>

        {isFiltered && (
          <button style={styles.resetBtn} onClick={resetFilter}>
            Reset
          </button>
        )}
      </div>

      {/* ================= LIST ================= */}
      {loading ? (
        <p style={styles.center}>Loading meetings...</p>
      ) : meetings.length === 0 ? (
        <div style={styles.empty}>
          <h3>No Meetings Found</h3>
          <p>Create your first meeting</p>
        </div>
      ) : (
        meetings.map((m) => (
          <div key={m._id} style={styles.card}>
            <h3 style={styles.title}>{m.team?.name || "Unknown Team"}</h3>

            <p style={styles.text}>📅 {new Date(m.date).toDateString()}</p>
            <p style={styles.text}>⏰ {m.time}</p>
            <p style={styles.text}>📍 {m.location}</p>

            <div style={styles.btnRow}>
              <button
                style={styles.secondaryBtn}
                onClick={() => navigate(`/meeting/edit/${m._id}`)}
              >
                Edit
              </button>

              <button
                style={styles.secondaryBtn}
                onClick={() => navigate(`/meeting/${m._id}/attendance`)}
              >
                Attendance
              </button>

              <button
                style={styles.dangerBtn}
                onClick={() => deleteMeeting(m._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}

      {/* ================= PAGINATION ================= */}
      {!isFiltered && (
        <div style={styles.pagination}>
          <button
            style={styles.pageBtn}
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Prev
          </button>

          <span>Page {page}</span>

          <button style={styles.pageBtn} onClick={() => setPage((p) => p + 1)}>
            Next
          </button>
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
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  filterCard: {
    maxWidth: 600,
    margin: "0 auto 16px",
    display: "flex",
    gap: 10,
    background: "#fff",
    padding: 12,
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    alignItems: "center",
    justifyContent: "space-between",
  },

  input: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    border: "1px solid #ddd",
    fontSize: 14,
    minWidth: 120,
  },

  filterBtn: {
    background: "#2b1247",
    color: "#fff",
    border: "none",
    padding: "10px 14px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
  },

  resetBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: 6,
    cursor: "pointer",
  },

  card: {
    maxWidth: 600,
    margin: "12px auto",
    background: "#fff",
    borderRadius: 12,
    padding: 16,
    border: "1px solid #e5e7eb",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  },

  title: {
    color: "#2b1247",
  },

  text: {
    fontSize: 13,
  },

  btnRow: {
    display: "flex",
    gap: 10,
    marginTop: 12,
  },

  primaryBtn: {
    background: "#2b1247",
    color: "#fff",
    border: "none",
    padding: "10px 14px",
    borderRadius: 8,
  },

  secondaryBtn: {
    flex: 1,
    background: "#eee",
    border: "1px solid #e5e7eb",
    padding: "10px",
    borderRadius: 8,
    cursor: "pointer",
  },

  dangerBtn: {
    flex: 1,
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: 8,
    cursor: "pointer",
  },

  pagination: {
    display: "flex",
    justifyContent: "space-between",
    maxWidth: 600,
    margin: "20px auto",
  },

  pageBtn: {
    padding: "6px 10px",
    borderRadius: 6,
    border: "1px solid #ddd",
  },

  center: {
    textAlign: "center",
  },

  empty: {
    textAlign: "center",
    marginTop: 40,
  },
  filterCardMobile: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
};
