// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import API from "../api/axios";
// import BackButton from "../components/BackButton";

// export default function MeetingAttendance() {
//   const { id } = useParams(); // meetingId

//   const [members, setMembers] = useState([]);
//   // const [selected, setSelected] = useState([]);
//   const [selected, setSelected] = useState({});

//   const fetchData = async () => {
//     try {
//       const meetingRes = await API.get(`/meeting/${id}`);

//       const teamId = meetingRes.data.team._id;
//       const teamRes = await API.get(`/team/${teamId}`);

//       const captain = teamRes.data.captain;
//       const membersList = teamRes.data.members || [];

//       const all = [
//         captain && {
//           _id: captain._id,
//           name: captain.name,
//           mobile: captain.mobile,
//         },
//         ...membersList.map((m) => m.user),
//       ].filter(Boolean);

//       setMembers(all);

//       const attendanceRes = await API.get(`/attendance/${id}`);

//       const map = {};

//       attendanceRes.data.forEach((a) => {
//         const userId = typeof a.user === "object" ? a.user._id : a.user;
//         map[userId] = a.status;
//       });

//       setSelected(map); 
//     } catch (err) {
//       console.log("ERROR:", err.response?.data || err.message);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const toggle = (userId) => {
//     setSelected((prev) => ({
//       ...prev,
//       [userId]: prev[userId] === "PRESENT" ? "ABSENT" : "PRESENT",
//     }));
//   };

//   const save = async () => {
//     const meetingRes = await API.get(`/meeting/${id}`);

//     const teamId = meetingRes.data?.team._id;

//     await API.post("/attendance", {
//       meetingId: id,
//       teamId,
//       attendees: selected,
//     });
//     console.log("Selected:", selected);

//     alert("Attendance saved");
//     fetchData(); 
//   };

//   return (
//     <div className="p-4 space-y-4">
//       <BackButton title="Mark Attendance" />

//       {members.length === 0 ? (
//         <p>No members found</p>
//       ) : (
//         members.map((m) => (
//           <div
//             key={m._id}
//             className="bg-white p-3 rounded shadow flex items-center justify-between"
//           >
//             <div>
//               <p className="font-semibold">{m.name || "No Name"}</p>
//               <p className="text-sm text-gray-500">{m.mobile}</p>
//             </div>

//             {/* <input
//               type="checkbox"
//               checked={selected.includes(m._id.toString())}
//               onChange={() => toggle(m._id)}
//             /> */}
//             <select
//               value={selected[m._id] || "ABSENT"}
//               onChange={(e) =>
//                 setSelected((prev) => ({
//                   ...prev,
//                   [m._id]: e.target.value,
//                 }))
//               }
//             >
//               <option value="PRESENT">Present</option>
//               <option value="ABSENT">Absent</option>
//               <option value="LATE">Late</option>
//             </select>
//           </div>
//         ))
//       )}

//       <button
//         className="w-full bg-primary text-white p-3 rounded"
//         onClick={save}
//       >
//         Save Attendance
//       </button>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

export default function MeetingAttendance() {
  const { id } = useParams();

  const [members, setMembers] = useState([]);
  const [selected, setSelected] = useState({});

  const fetchData = async () => {
    try {
      const meetingRes = await API.get(`/meeting/${id}`);

      const teamId = meetingRes.data.team._id;
      const teamRes = await API.get(`/team/${teamId}`);

      const captain = teamRes.data.captain;
      const membersList = teamRes.data.members || [];

      const all = [
        captain && {
          _id: captain._id,
          name: captain.name,
          mobile: captain.mobile,
        },
        ...membersList.map((m) => m.user),
      ].filter(Boolean);

      setMembers(all);

      const attendanceRes = await API.get(`/attendance/${id}`);

      const map = {};
      attendanceRes.data.forEach((a) => {
        const userId =
          typeof a.user === "object" ? a.user._id : a.user;

        map[userId] = a.status;
      });

      setSelected(map);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const setStatus = (userId, status) => {
    setSelected((prev) => ({
      ...prev,
      [userId]: status,
    }));
  };

  const save = async () => {
    const meetingRes = await API.get(`/meeting/${id}`);

    const teamId = meetingRes.data?.team._id;

    await API.post("/attendance", {
      meetingId: id,
      teamId,
      attendees: selected,
    });

    alert("Attendance saved");
    fetchData();
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <BackButton title="Mark Attendance" />

      {/* LIST */}
      {members.length === 0 ? (
        <p style={styles.center}>No members found</p>
      ) : (
        members.map((m) => (
          <div key={m._id} style={styles.card}>
            {/* USER INFO */}
            <div>
              <p style={styles.name}>{m.name || "No Name"}</p>
              <p style={styles.mobile}>{m.mobile}</p>
            </div>

            {/* STATUS BUTTONS */}
            <div style={styles.statusRow}>
              <button
                onClick={() => setStatus(m._id, "PRESENT")}
                style={{
                  ...styles.statusBtn,
                  background:
                    selected[m._id] === "PRESENT"
                      ? "#22c55e"
                      : "#f3f4f6",
                  color:
                    selected[m._id] === "PRESENT"
                      ? "#fff"
                      : "#000",
                }}
              >
                Present
              </button>

              <button
                onClick={() => setStatus(m._id, "LATE")}
                style={{
                  ...styles.statusBtn,
                  background:
                    selected[m._id] === "LATE"
                      ? "#f59e0b"
                      : "#f3f4f6",
                  color:
                    selected[m._id] === "LATE"
                      ? "#fff"
                      : "#000",
                }}
              >
                Late
              </button>

              <button
                onClick={() => setStatus(m._id, "ABSENT")}
                style={{
                  ...styles.statusBtn,
                  background:
                    selected[m._id] === "ABSENT"
                      ? "#ef4444"
                      : "#f3f4f6",
                  color:
                    selected[m._id] === "ABSENT"
                      ? "#fff"
                      : "#000",
                }}
              >
                Absent
              </button>
            </div>
          </div>
        ))
      )}

      {/* SAVE BUTTON */}
      <button style={styles.saveBtn} onClick={save}>
        Save Attendance
      </button>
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

  card: {
    maxWidth: 600,
    margin: "10px auto",
    background: "#fff",
    borderRadius: 12,
    padding: 14,
    border: "1px solid #e5e7eb",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontWeight: 700,
    color: "#2b1247",
    fontSize: 15,
  },

  mobile: {
    fontSize: 12,
    color: "#6b7280",
  },

  statusRow: {
    display: "flex",
    gap: 6,
  },

  statusBtn: {
    padding: "6px 10px",
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    cursor: "pointer",
    fontSize: 12,
    fontWeight: 600,
  },

  saveBtn: {
    width: "100%",
    maxWidth: 600,
    margin: "20px auto",
    display: "block",
    background: "#2b1247",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    border: "none",
    fontWeight: 700,
    cursor: "pointer",
  },

  center: {
    textAlign: "center",
    marginTop: 40,
    color: "#6b7280",
  },
};