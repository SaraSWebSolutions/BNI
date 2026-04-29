import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";
import { useAuth } from "../context/AuthContext";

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

      {/* FILTER CARD */}
      <div style={styles.card}>
        <button
          style={styles.primaryBtn}
          onClick={filterMeetings}
          disabled={!startDate || !endDate}
        >
          Apply Filter
        </button>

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

        {isFiltered && (
          <button style={styles.secondaryBtn} onClick={resetFilter}>
            Reset Filter
          </button>
        )}
      </div>

      {/* LIST */}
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
            {/* TEAM NAME */}
            <h3 style={styles.title}>{m.team?.name || "Unknown Team"}</h3>

            {/* DETAILS */}
            <p style={styles.text}>📅 {new Date(m.date).toDateString()}</p>
            <p style={styles.text}>⏰ {m.time}</p>
            <p style={styles.text}>📍 {m.location}</p>

            {/* ACTIONS */}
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

      {/* PAGINATION */}
      {!isFiltered && (
        <div style={styles.pagination}>
          <button
            style={styles.pageBtn}
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Prev
          </button>

          <span style={styles.pageText}>Page {page}</span>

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
    alignItems: "center",
    marginBottom: 16,
  },

  card: {
    maxWidth: 600,
    margin: "10px auto",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 14,
  },

  title: {
    margin: 0,
    fontSize: 16,
    fontWeight: 700,
    color: "#2b1247",
  },

  text: {
    fontSize: 13,
    color: "#555",
    marginTop: 4,
  },

  btnRow: {
    display: "flex",
    gap: 8,
    marginTop: 10,
  },

  primaryBtn: {
    background: "#2b1247",
    color: "#fff",
    border: "none",
    padding: "10px 14px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
  },

  secondaryBtn: {
    flex: 1,
    background: "#f3f4f6",
    border: "1px solid #e5e7eb",
    padding: "8px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 12,
  },

  dangerBtn: {
    flex: 1,
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "8px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 12,
  },

  input: {
    width: "100%",
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
    border: "1px solid #ddd",
  },

  pagination: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 20,
    maxWidth: 600,
    margin: "20px auto",
    alignItems: "center",
  },

  pageBtn: {
    padding: "8px 12px",
    borderRadius: 6,
    border: "1px solid #ddd",
    background: "#fff",
    cursor: "pointer",
  },

  pageText: {
    fontSize: 14,
    color: "#555",
  },

  center: {
    textAlign: "center",
    marginTop: 40,
    color: "#666",
  },

  empty: {
    textAlign: "center",
    marginTop: 60,
    color: "#666",
  },
};
