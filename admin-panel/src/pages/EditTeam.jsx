import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

export default function EditTeam() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [captain, setCaptain] = useState("");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTeam();
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchTeam = async () => {
    try {
      const res = await API.get(`/team/${id}`);

      setName(res.data.name);
      setCaptain(res.data.captain?._id || res.data.captain || "");
    } catch (err) {
      console.log(err);
    }
  };

  const update = async () => {
    if (!name || !captain) {
      alert("All fields required");
      return;
    }

    setLoading(true);
    try {
      await API.put(`/team/${id}`, {
        name,
        captain,
      });

      alert("Team Updated Successfully");
      navigate("/team");
    } catch (err) {
      alert("Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <BackButton title="Edit Team" />

      <div style={styles.card}>
        <h2 style={styles.title}>Update Team</h2>
        <p style={styles.subText}>Modify team details</p>

        {/* TEAM NAME */}
        <input
          style={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Team Name"
        />

        {/* CAPTAIN */}
        <select
          style={styles.input}
          value={captain}
          onChange={(e) => setCaptain(e.target.value)}
        >
          <option value="">Select Captain</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name} ({u.mobile})
            </option>
          ))}
        </select>

        {/* BUTTON */}
        <button
          style={loading ? styles.disabledBtn : styles.button}
          onClick={update}
          disabled={loading}
        >
          {loading ? "Updating..." : "Update Team"}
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
    color: "#111",
  },

  card: {
    maxWidth: 520,
    margin: "20px auto",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 18,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  title: {
    margin: 0,
  },

  subText: {
    marginTop: 4,
    marginBottom: 16,
    fontSize: 13,
    color: "#666",
  },

  input: {
    width: "100%",
    padding: 10,
    marginBottom: 12,
    borderRadius: 8,
    border: "1px solid #ddd",
    outline: "none",
    fontSize: 14,
  },

  button: {
    width: "100%",
    padding: 12,
    background: "#2b1247",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
  },

  disabledBtn: {
    width: "100%",
    padding: 12,
    background: "#9ca3af",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "not-allowed",
  },
};