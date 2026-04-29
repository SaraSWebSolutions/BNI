// import { useEffect, useState } from "react";
// import API from "../api/axios";

// export default function AdminDashboard() {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     API.get("/admin/dashboard").then(res => setData(res.data));
//   }, []);

//   if (!data) return <p className="p-4">Loading...</p>;

//   return (
//     <div className="p-4 space-y-4">

//       <h2 className="text-lg font-bold text-primary">
//         Admin Dashboard
//       </h2>

//       <div className="grid grid-cols-2 gap-3">

//         <div className="bg-white p-3 rounded shadow">
//           Teams: {data.totalTeams}
//         </div>

//         <div className="bg-white p-3 rounded shadow">
//           Meetings: {data.totalMeetings}
//         </div>

//         <div className="bg-white p-3 rounded shadow">
//           Referrals: {data.totalReferrals}
//         </div>

//         <div className="bg-white p-3 rounded shadow">
//           TYFCB: ₹{data.totalTYFCB}
//         </div>

//       </div>

//       <div className="bg-white p-4 rounded shadow">
//         <p className="text-sm text-gray-500">Top Team</p>
//         <p className="text-lg font-semibold text-primary">
//           {data.topTeam}
//         </p>
//       </div>

//     </div>
//   );
// }

import { useEffect, useState } from "react";
import API from "../api/axios";

export default function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/admin/dashboard").then((res) =>
      setData(res.data)
    );
  }, []);

  if (!data) {
    return (
      <p style={styles.center}>Loading dashboard...</p>
    );
  }

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <h2 style={styles.title}>Admin Dashboard</h2>

      {/* KPI GRID */}
      <div style={styles.grid}>
        <div style={styles.card}>
          <p style={styles.label}>Teams</p>
          <h3 style={styles.value}>{data.totalTeams}</h3>
        </div>

        <div style={styles.card}>
          <p style={styles.label}>Meetings</p>
          <h3 style={styles.value}>{data.totalMeetings}</h3>
        </div>

        <div style={styles.card}>
          <p style={styles.label}>Referrals</p>
          <h3 style={styles.value}>{data.totalReferrals}</h3>
        </div>

        <div style={styles.card}>
          <p style={styles.label}>TYFCB</p>
          <h3 style={styles.value}>₹{data.totalTYFCB}</h3>
        </div>
      </div>

      {/* TOP TEAM CARD */}
      <div style={styles.topCard}>
        <p style={styles.label}>Top Performing Team</p>
        <h3 style={styles.topValue}>
          {data.topTeam || "N/A"}
        </h3>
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

  title: {
    fontSize: 18,
    fontWeight: 700,
    color: "#2b1247",
    marginBottom: 16,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 12,
  },

  card: {
    background: "#fff",
    padding: 14,
    borderRadius: 12,
    border: "1px solid #e5e7eb",
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
  },

  label: {
    fontSize: 12,
    color: "#6b7280",
    marginBottom: 4,
  },

  value: {
    fontSize: 18,
    fontWeight: 700,
    color: "#2b1247",
  },

  topCard: {
    marginTop: 16,
    background: "#fff",
    padding: 16,
    borderRadius: 12,
    borderLeft: "5px solid #2b1247",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  topValue: {
    fontSize: 18,
    fontWeight: 700,
    color: "#2b1247",
    marginTop: 6,
  },

  center: {
    padding: 20,
    textAlign: "center",
    color: "#6b7280",
  },
};