// import { useState, useEffect, use } from "react";
// import API from "../api/axios";
// import BackButton from "../components/BackButton";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function CreateTeam() {
//   const { user } = useAuth();

//   const [name, setName] = useState("");
//   const [users, setUsers] = useState([]);
//   const [captain, setCaptain] = useState("");
//   const [members, setMembers] = useState([]);

//   const navigate = useNavigate();

//   // useEffect(() => {
//   //   if (user.role === "USER") {
//   //     alert("Access Denied");
//   //     navigate("/");
//   //   }
//   // }, [user, navigate]);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const res = await API.get("/users");

//         const captains = res.data.filter((u) => u.role === "CAPTAIN");

//         setUsers(captains);
//       } catch (err) {
//         alert("Failed to fetch users");
//       }
//     };
//     fetchUsers();
//   }, []);

//   const toggleMember = (id) => {
//     setMembers((prev) =>
//       prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id],
//     );
//   };

//   const save = async () => {
//     if (!name) return alert("Team name required");
//     if (!captain) return alert("Select captain");

//     try {
//       await API.post("/team", {
//         name,
//         captain,
//         members,
//       });

//       alert("Team Created");
//       navigate("/team");
//     } catch (err) {
//       alert(err.response?.data?.message || "Error");
//     }
//   };

//   return (
//     <div className="p-4 space-y-4">
//       <BackButton title="Create Team" />

//       <input
//         className="w-full p-3 border rounded-lg"
//         placeholder="Team Name"
//         onChange={(e) => setName(e.target.value)}
//       />

//       {/* Captain */}
//       <select
//         className="w-full p-3 border rounded-lg"
//         onChange={(e) => setCaptain(e.target.value)}
//       >
//         <option value="">Select Captain</option>
//         {users.map((u) => (
//           <option key={u._id} value={u._id}>
//             {u.name} ({u.mobile})
//           </option>
//         ))}
//       </select>

//       <button
//         className="w-full bg-primary text-white p-3 rounded-lg"
//         onClick={save}
//       >
//         Create Team
//       </button>
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import API from "../api/axios";
import BackButton from "../components/BackButton";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function CreateTeam() {
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [users, setUsers] = useState([]);
  const [captain, setCaptain] = useState("");
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await API.get("/users");
        const captains = res.data.filter((u) => u.role === "CAPTAIN");
        setUsers(captains);
      } catch (err) {
        alert("Failed to fetch users");
      }
    };
    fetchUsers();
  }, []);

  const toggleMember = (id) => {
    setMembers((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const save = async () => {
    if (!name) return alert("Team name required");
    if (!captain) return alert("Select captain");

    setLoading(true);
    try {
      await API.post("/team", {
        name,
        captain,
        members,
      });

      alert("Team Created");
      navigate("/team");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <BackButton title="Create Team" />

      <div style={styles.card}>
        <h2 style={styles.title}>Create New Team</h2>
        <p style={styles.subText}>Assign captain and members</p>

        {/* TEAM NAME */}
        <input
          style={styles.input}
          placeholder="Team Name"
          onChange={(e) => setName(e.target.value)}
        />

        {/* CAPTAIN SELECT */}
        <select
          style={styles.input}
          onChange={(e) => setCaptain(e.target.value)}
        >
          <option value="">Select Captain</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.name} ({u.mobile})
            </option>
          ))}
        </select>

        {/* MEMBERS INFO */}
        <div style={styles.infoBox}>
          <p style={{ margin: 0, fontSize: 13, color: "#666" }}>
            Members Selection (optional feature ready)
          </p>
        </div>

        {/* BUTTON */}
        <button
          style={loading ? styles.disabledBtn : styles.button}
          onClick={save}
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Team"}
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

  infoBox: {
    background: "#f9fafb",
    border: "1px dashed #d1d5db",
    padding: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
};