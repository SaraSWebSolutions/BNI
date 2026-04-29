// import { useState, useEffect } from "react";
// import API from "../api/axios";
// import Navbar from "../components/Navbar";
// import BackButton from "../components/BackButton";

// export default function Referral() {
//   const [data, setData] = useState({});
//   const [teams, setTeams] = useState([]);
//   const [teamId, setTeamId] = useState("");

//   useEffect(() => {
//     API.get("/team")
//       .then(res => setTeams(res.data.data || []))
//       .catch(() => setTeams([]));
//   }, []);

//   const submit = async () => {
//     try {
//       await API.post("/referral", {
//         team: teamId,
//         referrals: Number(data.referrals || 0),
//         visitors: Number(data.visitors || 0),
//         tyfcbValue: Number(data.tyfcbValue || 0),
//         ask: data.ask || ""
//       });

//       alert("Submitted");

//     } catch (err) {
//       console.log(err);
//       alert("Submit failed");
//     }
//   };

//   return (
//     <div className="p-4 pb-16 space-y-4">

//       <BackButton title="Referral" />

//       <input
//         className="w-full p-3 border rounded-lg"
//         placeholder="Referrals"
//         onChange={(e) =>
//           setData({ ...data, referrals: e.target.value })
//         }
//       />

//       <input
//         className="w-full p-3 border rounded-lg"
//         placeholder="Visitors"
//         onChange={(e) =>
//           setData({ ...data, visitors: e.target.value })
//         }
//       />

//       <input
//         className="w-full p-3 border rounded-lg"
//         placeholder="TYFCB"
//         onChange={(e) =>
//           setData({ ...data, tyfcbValue: e.target.value })
//         }
//       />

//       <textarea
//         className="w-full p-3 border rounded-lg"
//         placeholder="Ask"
//         onChange={(e) =>
//           setData({ ...data, ask: e.target.value })
//         }
//       />

//       <select
//         className="w-full p-3 border rounded-lg"
//         onChange={(e) => setTeamId(e.target.value)}
//       >
//         <option value="">Select Team</option>

//         {Array.isArray(teams) &&
//           teams.map((t) => (
//             <option key={t._id} value={t._id}>
//               {t.name}
//             </option>
//           ))}
//       </select>

//       <button
//         className="w-full bg-purple-600 text-white p-3 rounded-lg"
//         onClick={submit}
//       >
//         Submit
//       </button>

//       <Navbar />
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";

export default function Referral() {
  const [data, setData] = useState({});
  const [teams, setTeams] = useState([]);
  const [teamId, setTeamId] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    API.get("/team")
      .then((res) => setTeams(res.data.data || []))
      .catch(() => setTeams([]));
  }, []);

  const submit = async () => {
    if (!teamId) return alert("Select team first");

    try {
      setLoading(true);

      await API.post("/referral", {
        team: teamId,
        referrals: Number(data.referrals || 0),
        visitors: Number(data.visitors || 0),
        tyfcbValue: Number(data.tyfcbValue || 0),
        ask: data.ask || "",
      });

      alert("Submitted Successfully");
      setData({});
      setTeamId("");
    } catch (err) {
      console.log(err);
      alert("Submit failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <BackButton title="Referral Entry" />

      <div style={styles.card}>
        <h2 style={styles.title}>Add Referral Data</h2>
        <p style={styles.subText}>Enter weekly BNI performance details</p>

        {/* REFERRALS */}
        <input
          style={styles.input}
          placeholder="Referrals"
          value={data.referrals || ""}
          onChange={(e) =>
            setData({ ...data, referrals: e.target.value })
          }
        />

        {/* VISITORS */}
        <input
          style={styles.input}
          placeholder="Visitors"
          value={data.visitors || ""}
          onChange={(e) =>
            setData({ ...data, visitors: e.target.value })
          }
        />

        {/* TYFCB */}
        <input
          style={styles.input}
          placeholder="TYFCB Value"
          value={data.tyfcbValue || ""}
          onChange={(e) =>
            setData({ ...data, tyfcbValue: e.target.value })
          }
        />

        {/* ASK */}
        <textarea
          style={styles.textarea}
          placeholder="Ask"
          value={data.ask || ""}
          onChange={(e) =>
            setData({ ...data, ask: e.target.value })
          }
        />

        {/* TEAM */}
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

        {/* BUTTON */}
        <button
          style={loading ? styles.disabledBtn : styles.button}
          onClick={submit}
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit Referral"}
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
  },

  textarea: {
    width: "100%",
    padding: 10,
    marginBottom: 12,
    borderRadius: 8,
    border: "1px solid #ddd",
    minHeight: 80,
    resize: "none",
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