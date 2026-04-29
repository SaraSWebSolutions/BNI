// import { useEffect, useState } from "react";
// import API from "../api/axios";
// import {
//   PieChart,
//   Pie,
//   Cell,
//   Legend,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   CartesianGrid,
// } from "recharts";
// import Navbar from "../components/Navbar";
// import { useNavigate } from "react-router-dom";

// export default function Dashboard() {
//   const user = JSON.parse(localStorage.getItem("user") || "null");
//   const [report, setReport] = useState({
//     totals: {
//       totalReferrals: 10,
//       totalVisitors: 20,
//       totalTYFCB: 15,
//       meetingCount: 5,
//       teamCount: 6,
//     },
//     chart: [],
//   });

//   const [loading, setLoading] = useState(true);

//   const [teamId, setTeamId] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const navigate = useNavigate();

//   const COLORS = ["#10b981", "#3b82f6"];

//   useEffect(() => {
//     fetchReport();
//   }, []);

//   const fetchReport = async () => {
//     try {
//       setLoading(true);

//       const res = await API.get("/report/dashboard", {
//         params: { teamId, startDate, endDate },
//       });

//       setReport(res.data);
//     } catch (err) {
//       console.log(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleFilter = () => {
//     fetchReport();
//   };

//   // ===============================
//   // 🔷 SKELETON COMPONENTS
//   // ===============================
//   const SkeletonBox = ({ className }) => (
//     <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
//   );

//   const SummarySkeleton = () => (
//     <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
//       {[1, 2, 3, 4, 5].map((i) => (
//         <div key={i} className="bg-white p-3 rounded shadow text-center">
//           <SkeletonBox className="h-3 w-20 mx-auto mb-2" />
//           <SkeletonBox className="h-6 w-12 mx-auto" />
//         </div>
//       ))}
//     </div>
//   );

//   const ChartSkeleton = () => (
//     <div className="bg-white p-3 rounded shadow space-y-3">
//       <SkeletonBox className="h-4 w-40" />
//       <SkeletonBox className="h-[300px] w-full" />
//     </div>
//   );

//   return (
//     <div className="p-4 space-y-4">
//       {/* <div className="flex justify-end p-4">
//         <button
//           className="bg-blue-600 text-white px-4 py-2 rounded"
//           onClick={() => navigate("/create-captain")}
//         >
//           Create Captain
//         </button>
//       </div> */}

//       {user?.role === "ADMIN" && (
//         <div className="flex justify-end p-4">
//           <button
//             className="bg-blue-600 text-white px-4 py-2 rounded"
//             onClick={() => navigate("/captain-create")}
//           >
//             + Create Captain
//           </button>
//         </div>
//       )}

//       {/* 🔷 FILTERS */}
//       <div className="bg-white p-3 rounded shadow space-y-2">
//         <input
//           placeholder="Team ID"
//           className="border p-2 w-full"
//           value={teamId}
//           onChange={(e) => setTeamId(e.target.value)}
//         />

//         <div className="flex gap-2">
//           <input
//             type="date"
//             className="border p-2 w-full"
//             value={startDate}
//             onChange={(e) => setStartDate(e.target.value)}
//           />

//           <input
//             type="date"
//             className="border p-2 w-full"
//             value={endDate}
//             onChange={(e) => setEndDate(e.target.value)}
//           />
//         </div>

//         <button
//           onClick={handleFilter}
//           className="bg-blue-500 text-white px-4 py-2 rounded w-full"
//         >
//           Apply Filter
//         </button>
//       </div>

//       {/* 🔷 SUMMARY CARDS */}
//       {loading ? (
//         <SummarySkeleton />
//       ) : (
//         <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
//           <div className="bg-white p-3 rounded shadow text-center">
//             <p className="text-gray-500">Referrals</p>
//             <h2 className="text-xl font-bold">
//               {report.totals.totalReferrals}
//             </h2>
//           </div>

//           <div className="bg-white p-3 rounded shadow text-center">
//             <p className="text-gray-500">Visitors</p>
//             <h2 className="text-xl font-bold">{report.totals.totalVisitors}</h2>
//           </div>

//           <div className="bg-white p-3 rounded shadow text-center">
//             <p className="text-gray-500">TYFCB</p>
//             <h2 className="text-xl font-bold">{report.totals.totalTYFCB}</h2>
//           </div>

//           <div className="bg-white p-3 rounded shadow text-center">
//             <p className="text-gray-500">Meetings</p>
//             <h2 className="text-xl font-bold">{report.totals.meetingCount}</h2>
//           </div>

//           <div className="bg-white p-3 rounded shadow text-center">
//             <p className="text-gray-500">Teams</p>
//             <h2 className="text-xl font-bold">{report.totals.teamCount}</h2>
//           </div>
//         </div>
//       )}

//       {/* 🔷 PIE CHART */}
//       {loading ? (
//         <ChartSkeleton />
//       ) : (
//         <div className="bg-white p-3 rounded shadow mt-4">
//           <h2 className="font-bold mb-2">Referral → Visitor Conversion</h2>

//           <ResponsiveContainer width="100%" height={300}>
//             <PieChart>
//               <Pie
//                 data={[
//                   {
//                     name: "Visitors (Converted)",
//                     value: report.totals.totalVisitors || 0,
//                   },
//                   {
//                     name: "Not Converted",
//                     value: Math.max(
//                       (report.totals.totalReferrals || 0) -
//                         (report.totals.totalVisitors || 0),
//                       0,
//                     ),
//                   },
//                 ]}
//                 cx="50%"
//                 cy="50%"
//                 outerRadius={100}
//                 label
//                 dataKey="value"
//               >
//                 <Cell fill={COLORS[0]} />
//                 <Cell fill={COLORS[1]} />
//               </Pie>

//               <Tooltip />
//               <Legend />
//             </PieChart>
//           </ResponsiveContainer>

//           <div className="text-center mt-2 font-semibold">
//             Conversion Rate:{" "}
//             {report.totals.totalReferrals
//               ? (
//                   (report.totals.totalVisitors / report.totals.totalReferrals) *
//                   100
//                 ).toFixed(2)
//               : 0}
//             %
//           </div>
//         </div>
//       )}

//       {/* 🔷 BAR CHART */}
//       {loading ? (
//         <ChartSkeleton />
//       ) : (
//         <div className="bg-white p-3 rounded shadow">
//           <h2 className="font-bold mb-2">Daily Report</h2>

//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={report.chart}>
//               <CartesianGrid strokeDasharray="3 3" />

//               <XAxis dataKey="date" />
//               <YAxis />
//               <Tooltip />

//               <Bar dataKey="referrals" fill="#3b82f6" />
//               <Bar dataKey="visitors" fill="#10b981" />
//               <Bar dataKey="tyfcb" fill="#f59e0b" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       )}

//       <Navbar />
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import API from "../api/axios";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [report, setReport] = useState({
    totals: {
      totalReferrals: 0,
      totalVisitors: 0,
      totalTYFCB: 0,
      meetingCount: 0,
      teamCount: 0,
    },
    chart: [],
  });

  const [teamId, setTeamId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const navigate = useNavigate();

  const COLORS = ["#2b1247", "#10b981"];

  useEffect(() => {
    fetchReport();
  }, []);

  const fetchReport = async () => {
    try {
      const res = await API.get("/report/dashboard", {
        params: { teamId, startDate, endDate },
      });
      setReport(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <div>
          <h2 style={{ margin: 0 }}>Dashboard</h2>
          <p style={styles.subText}>Welcome {user?.role}</p>
        </div>

        {user?.role === "ADMIN" && (
          <button
            style={styles.button}
            onClick={() => navigate("/captain-create")}
          >
            + Create Captain
          </button>
        )}
      </div>

      {/* FILTER CARD */}
      <div style={styles.card}>
        <input
          placeholder="Team ID"
          value={teamId}
          onChange={(e) => setTeamId(e.target.value)}
          style={styles.input}
        />

        <div style={styles.row}>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={styles.input}
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            style={styles.input}
          />
        </div>

        <button style={styles.buttonFull} onClick={fetchReport}>
          Apply Filter
        </button>
      </div>

      {/* KPI GRID */}
      <div style={styles.grid}>
        <Card title="Referrals" value={report.totals.totalReferrals} />
        <Card title="Visitors" value={report.totals.totalVisitors} />
        <Card title="TYFCB" value={report.totals.totalTYFCB} />
        <Card title="Meetings" value={report.totals.meetingCount} />
        <Card title="Teams" value={report.totals.teamCount} />
      </div>

      {/* CHARTS */}
      <div style={styles.chartGrid}>
        {/* PIE */}
        <div style={styles.card}>
          <h3 style={styles.title}>Conversion Rate</h3>

          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={[
                  {
                    name: "Visitors",
                    value: report.totals.totalVisitors,
                  },
                  {
                    name: "Pending",
                    value: Math.max(
                      report.totals.totalReferrals -
                        report.totals.totalVisitors,
                      0
                    ),
                  },
                ]}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                <Cell fill="#2b1247" />
                <Cell fill="#10b981" />
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>

          <p style={styles.centerText}>
            Conversion:{" "}
            {report.totals.totalReferrals
              ? (
                  (report.totals.totalVisitors /
                    report.totals.totalReferrals) *
                  100
                ).toFixed(2)
              : 0}
            %
          </p>
        </div>

        {/* BAR */}
        <div style={styles.card}>
          <h3 style={styles.title}>Daily Report</h3>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={report.chart}>
              <CartesianGrid stroke="#eee" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />

              <Bar dataKey="referrals" fill="#2b1247" />
              <Bar dataKey="visitors" fill="#10b981" />
              <Bar dataKey="tyfcb" fill="#f59e0b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <Navbar />
    </div>
  );
}

/* ================= CLEAN UI STYLES ================= */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f6fa",
    padding: 16,
    color: "#111",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  subText: {
    margin: 0,
    fontSize: 13,
    color: "#666",
  },

  button: {
    background: "#2b1247",
    color: "#fff",
    border: "none",
    padding: "10px 14px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 600,
  },

  buttonFull: {
    width: "100%",
    background: "#2b1247",
    color: "#fff",
    border: "none",
    padding: 10,
    borderRadius: 8,
    cursor: "pointer",
  },

  card: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },

  input: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    border: "1px solid #ddd",
    outline: "none",
  },

  row: {
    display: "flex",
    gap: 10,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
    gap: 12,
    marginBottom: 14,
  },

  chartGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
  },

  title: {
    marginBottom: 10,
  },

  centerText: {
    textAlign: "center",
    marginTop: 10,
    fontWeight: 600,
  },
};

/* KPI CARD */
function Card({ title, value }) {
  return (
    <div style={styles.card}>
      <p style={{ margin: 0, fontSize: 12, color: "#666" }}>{title}</p>
      <h3 style={{ margin: 0 }}>{value}</h3>
    </div>
  );
}