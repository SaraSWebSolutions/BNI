import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";
import { useAuth } from "../context/AuthContext";

export default function TeamList() {
  const [teams, setTeams] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const limit = 5;
  const navigate = useNavigate();

  const fetchTeams = async () => {
    try {
      setLoading(true);

      const res = await API.get("/team", {
        params: {
          page,
          limit,
          role: user.role,
          userId: user._id,
        },
      });

      setTeams(res.data?.data || []);
    } catch (err) {
      console.log(err);
      setTeams([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, [page]);

  const deleteTeam = async (id) => {
    if (!window.confirm("Delete this team?")) return;

    try {
      await API.delete(`/team/${id}`);
      fetchTeams();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <BackButton title="Teams" />

        {(user.role === "ADMIN" || user.role === "CAPTAIN") && (
          <button
            style={styles.primaryBtn}
            onClick={() => navigate("/team/create")}
          >
            + Create Team
          </button>
        )}
      </div>

      {/* LIST */}
      {loading ? (
        <p style={styles.center}>Loading teams...</p>
      ) : teams.length === 0 ? (
        <div style={styles.empty}>
          <h3>No Teams Found</h3>
          <p>Create your first team to get started</p>
        </div>
      ) : (
        teams.map((team) => (
          <div key={team._id} style={styles.card}>
            {/* TEAM NAME */}
            <h3 style={styles.title}>{team.name}</h3>

            {/* ACTIONS */}
            <div style={styles.btnRow}>
              <button
                style={styles.secondaryBtn}
                onClick={() => navigate(`/team/${team._id}/members`)}
              >
                View Members
              </button>

              <button
                style={styles.secondaryBtn}
                onClick={() => navigate(`/team/edit/${team._id}`)}
              >
                Edit
              </button>

              <button
                style={styles.dangerBtn}
                onClick={() => deleteTeam(team._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}

      {/* PAGINATION */}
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
    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
  },

  title: {
    margin: 0,
    fontSize: 16,
    fontWeight: 700,
    color: "#2b1247",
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

  pagination: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 20,
    alignItems: "center",
    maxWidth: 600,
    marginLeft: "auto",
    marginRight: "auto",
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
