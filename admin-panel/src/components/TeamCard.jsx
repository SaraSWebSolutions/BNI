import { useNavigate } from "react-router-dom";

export default function TeamCard({ team, onDelete }) {
  const navigate = useNavigate();

  return (
    <div style={styles.card}>

      {/* MAIN CLICKABLE AREA */}
      <div
        style={styles.body}
        onClick={() => navigate(`/team/${team._id}`)}
      >
        <h2 style={styles.title}>
          {team.name}
        </h2>

        <p style={styles.meta}>
          👑 Captain:{" "}
          <span style={styles.value}>
            {team.captain?.name || team.captain || "N/A"}
          </span>
        </p>

        <p style={styles.meta}>
          🧑‍🤝‍🧑 Members:{" "}
          <span style={styles.value}>
            {team.members?.length || 0}
          </span>
        </p>
      </div>

      {/* ACTIONS */}
      <div style={styles.actions}>
        <button
          style={styles.editBtn}
          onClick={() => navigate(`/team/edit/${team._id}`)}
        >
          Edit
        </button>

        <button
          style={styles.deleteBtn}
          onClick={() => onDelete(team._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  card: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
    transition: "0.2s",
  },

  body: {
    cursor: "pointer",
    paddingBottom: 10,
  },

  title: {
    margin: 0,
    fontSize: 16,
    fontWeight: 700,
    color: "#2b1247",
  },

  meta: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 4,
  },

  value: {
    color: "#111",
    fontWeight: 500,
  },

  actions: {
    display: "flex",
    gap: 8,
    borderTop: "1px solid #f1f5f9",
    paddingTop: 10,
  },

  editBtn: {
    flex: 1,
    padding: "8px",
    borderRadius: 8,
    border: "none",
    background: "#2b1247",
    color: "#fff",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
  },

  deleteBtn: {
    flex: 1,
    padding: "8px",
    borderRadius: 8,
    border: "1px solid #ef4444",
    background: "#fff",
    color: "#ef4444",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
  },
};