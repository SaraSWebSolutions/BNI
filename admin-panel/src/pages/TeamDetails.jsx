import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

export default function TeamDetails() {
  const { id } = useParams();

  const [team, setTeam] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAll();
  }, [id]);

  const fetchAll = async () => {
    try {
      setLoading(true);

      const [teamRes, userRes] = await Promise.all([
        API.get(`/team/${id}`),
        API.get("/users"),
      ]);

      setTeam(teamRes.data);
      setUsers(userRes.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const addMember = async (userId) => {
    try {
      await API.post("/team/add-member", {
        teamId: id,
        userId,
      });

      fetchAll();
    } catch (err) {
      alert("Failed to add member");
    }
  };

  const removeMember = async (userId) => {
    try {
      await API.post("/team/remove-member", {
        teamId: id,
        userId,
      });

      fetchAll();
    } catch (err) {
      alert("Failed to remove member");
    }
  };

  if (loading) {
    return (
      <div style={styles.center}>
        Loading team...
      </div>
    );
  }

  if (!team) {
    return (
      <div style={styles.center}>
        Team not found
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <BackButton title="Team Details" />

      <div style={styles.card}>
        {/* TEAM NAME */}
        <h2 style={styles.title}>{team.name}</h2>

        {/* CAPTAIN */}
        <div style={styles.section}>
          <span style={styles.label}>👑 Captain</span>
          <p style={styles.value}>
            {team.captain?.name || team.captain?.mobile || "N/A"}
          </p>
        </div>

        {/* MEMBERS */}
        <div style={styles.section}>
          <span style={styles.label}>
            👥 Members ({team.members?.length || 0})
          </span>

          {team.members?.length > 0 ? (
            <div style={styles.memberList}>
              {team.members.map((m, index) => (
                <div key={m.user?._id || index} style={styles.memberCard}>
                  <span>{m.user?.name || m.user?.mobile || "User"}</span>

                  <button
                    style={styles.removeBtn}
                    onClick={() => removeMember(m.user._id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p style={styles.empty}>No members added</p>
          )}
        </div>

        {/* ADD MEMBERS */}
        <div style={styles.section}>
          <span style={styles.label}>➕ Add Members</span>

          <div style={styles.addBox}>
            {users.map((u) => (
              <div key={u._id} style={styles.addRow}>
                <span>{u.name}</span>

                <button
                  style={styles.addBtn}
                  onClick={() => addMember(u._id)}
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>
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
    color: "#111",
  },

  card: {
    maxWidth: 600,
    margin: "20px auto",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 18,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  title: {
    margin: 0,
    fontSize: 20,
    fontWeight: 700,
    color: "#2b1247",
  },

  section: {
    marginTop: 16,
  },

  label: {
    fontSize: 13,
    color: "#666",
    fontWeight: 500,
  },

  value: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: 600,
    color: "#111",
  },

  memberList: {
    marginTop: 10,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },

  memberCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderRadius: 8,
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
  },

  removeBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 12,
  },

  addBox: {
    marginTop: 10,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },

  addRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: 10,
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    background: "#fff",
  },

  addBtn: {
    background: "#2b1247",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 12,
  },

  center: {
    textAlign: "center",
    marginTop: 50,
    color: "#666",
  },
};