// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import API from "../api/axios";
// import BackButton from "../components/BackButton";

// export default function EditMeeting() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [teams, setTeams] = useState([]);

//   const [form, setForm] = useState({
//     team: "",
//     date: "",
//     time: "",
//     location: ""
//   });

//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetchMeeting();
//     fetchTeams();
//   }, []);

//   const fetchTeams = async () => {
//     const res = await API.get("/team");
//     setTeams(res.data.data || []);
//   };

//   const fetchMeeting = async () => {
//     try {
//       const res = await API.get(`/meeting/${id}`);

//       setForm({
//         team: res.data.team || "",
//         date: res.data.date?.split("T")[0] || "",
//         time: res.data.time || "",
//         location: res.data.location || ""
//       });

//     } catch (err) {
//       console.log(err);
//     }
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const update = async () => {
//     try {
//       setLoading(true);

//       await API.put(`/meeting/${id}`, form);

//       alert("Updated successfully");
//       navigate("/meeting");

//     } catch (err) {
//       alert("Update failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="p-4 space-y-3">
//       <BackButton title="Edit Meeting" />
//       <h2 className="text-xl font-bold">Edit Meeting</h2>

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
//         value={form.date}
//         onChange={handleChange}
//         className="border p-2 w-full"
//       />

//       <input
//         type="time"
//         name="time"
//         value={form.time}
//         onChange={handleChange}
//         className="border p-2 w-full"
//       />

//       <input
//         name="location"
//         value={form.location}
//         onChange={handleChange}
//         className="border p-2 w-full"
//       />

//       <button
//         onClick={update}
//         disabled={loading}
//         className="bg-blue-500 text-white px-4 py-2 w-full rounded"
//       >
//         {loading ? "Updating..." : "Update Meeting"}
//       </button>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

export default function EditMeeting() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [teams, setTeams] = useState([]);

  const [form, setForm] = useState({
    team: "",
    date: "",
    time: "",
    location: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMeeting();
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const res = await API.get("/team");
      setTeams(res.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchMeeting = async () => {
    try {
      const res = await API.get(`/meeting/${id}`);

      setForm({
        team: res.data.team || "",
        date: res.data.date?.split("T")[0] || "",
        time: res.data.time || "",
        location: res.data.location || "",
      });
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const update = async () => {
    try {
      setLoading(true);

      await API.put(`/meeting/${id}`, form);

      alert("Meeting updated successfully");
      navigate("/meeting");
    } catch (err) {
      alert("Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <BackButton title="Edit Meeting" />

      <div style={styles.card}>
        <h2 style={styles.title}>Update Meeting</h2>
        <p style={styles.subText}>Edit meeting details below</p>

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
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          style={styles.input}
        />

        {/* BUTTON */}
        <button
          style={loading ? styles.disabledBtn : styles.button}
          onClick={update}
          disabled={loading}
        >
          {loading ? "Updating..." : "Update Meeting"}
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