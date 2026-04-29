// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../api/axios";
// import Navbar from "../components/Navbar";
// import BackButton from "../components/BackButton";

// export default function Meeting() {
//   const [form, setForm] = useState({
//     team: "",
//     date: "",
//     time: "",
//     location: ""
//   });

//   const [teams, setTeams] = useState([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     API.get("/team")
//       .then(res => setTeams(res.data.data || []))
//       .catch(console.log);
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const save = async () => {
//     try {
//       await API.post("/meeting", form);
//       alert("Meeting Created");
//       navigate("/meeting");
//     } catch (err) {
//       alert(err.response?.data?.message || "Error");
//     }
//   };

//   return (
//     <div className="p-4 pb-16 space-y-4">

//       <BackButton title="Create Meeting" />

//       {/* Team */}
//       <select
//         name="team"
//         className="w-full p-3 border rounded-lg"
//         value={form.team}
//         onChange={handleChange}
//       >
//         <option value="">Select Team</option>
//         {teams.map(t => (
//           <option key={t._id} value={t._id}>{t.name}</option>
//         ))}
//       </select>

//       <input
//         type="date"
//         name="date"
//         className="w-full p-3 border rounded-lg"
//         value={form.date}
//         onChange={handleChange}
//       />

//       <input
//         type="time"
//         name="time"
//         className="w-full p-3 border rounded-lg"
//         value={form.time}
//         onChange={handleChange}
//       />

//       <input
//         type="text"
//         name="location"
//         placeholder="Enter Meeting Location"
//         className="w-full p-3 border rounded-lg"
//         value={form.location}
//         onChange={handleChange}
//       />

//       <button
//         className="w-full bg-primary text-white p-3 rounded-lg"
//         onClick={save}
//       >
//         Save Meeting
//       </button>

//       <Navbar />
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";

export default function Meeting() {
  const [form, setForm] = useState({
    team: "",
    date: "",
    time: "",
    location: "",
  });

  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    API.get("/team")
      .then((res) => setTeams(res.data.data || []))
      .catch(console.log);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const save = async () => {
    if (!form.team || !form.date || !form.time || !form.location) {
      alert("All fields are required");
      return;
    }

    try {
      setLoading(true);
      await API.post("/meeting", form);

      alert("Meeting Created Successfully");
      navigate("/meeting");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <BackButton title="Create Meeting" />

      <div style={styles.card}>
        <h2 style={styles.title}>Schedule Meeting</h2>
        <p style={styles.subText}>Fill meeting details below</p>

        {/* TEAM */}
        <select
          name="team"
          value={form.team}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="">Select Team</option>
          {teams.map((t) => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
        </select>

        {/* DATE */}
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          style={styles.input}
        />

        {/* TIME */}
        <input
          type="time"
          name="time"
          value={form.time}
          onChange={handleChange}
          style={styles.input}
        />

        {/* LOCATION */}
        <input
          type="text"
          name="location"
          placeholder="Enter Meeting Location"
          value={form.location}
          onChange={handleChange}
          style={styles.input}
        />

        {/* BUTTON */}
        <button
          style={loading ? styles.disabledBtn : styles.button}
          onClick={save}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Meeting"}
        </button>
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
    background: "#fff",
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