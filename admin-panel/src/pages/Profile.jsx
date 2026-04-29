// import { useNavigate } from "react-router-dom";

// export default function Profile() {
//   const navigate = useNavigate();

//   const user = JSON.parse(localStorage.getItem("user") || "null");

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     navigate("/");
//   };

//   if (!user) {
//     return (
//       <div style={{ padding: 20 }}>
//         <h2>❌ No user logged in</h2>
//         <p>Please login again</p>
//         <button onClick={() => navigate("/")}>
//           Go to Login
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>👤 Profile</h2>

//       <p><b>Mobile:</b> {user.mobile}</p>
//       <p><b>Role:</b> {user.role}</p>

//       <button onClick={handleLogout} style={{ marginTop: 10 }}>
//         Logout
//       </button>
//     </div>
//   );
// }

import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <h2>❌ No user logged in</h2>
          <p>Please login again</p>

          <button style={styles.button} onClick={() => navigate("/")}>
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <div style={styles.header}>
        <h2 style={{ margin: 0 }}>Profile</h2>
        <p style={styles.subText}>Account Information</p>
      </div>

      {/* PROFILE GRID */}
      <div style={styles.grid}>
        <InfoCard label="Mobile Number" value={user.mobile} />
        <InfoCard label="Role" value={user.role} />
        <InfoCard label="User ID" value={user._id || "N/A"} />
        <InfoCard label="Status" value="Active" />
      </div>

      {/* ACTION */}
      <div style={styles.card}>
        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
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

  header: {
    marginBottom: 16,
  },

  subText: {
    margin: 0,
    fontSize: 13,
    color: "#666",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: 12,
    marginBottom: 14,
  },

  card: {
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },

  button: {
    background: "#2b1247",
    color: "#fff",
    border: "none",
    padding: "10px 14px",
    borderRadius: 8,
    cursor: "pointer",
    marginTop: 10,
  },

  logoutBtn: {
    background: "#2b1247",
    color: "#fff",
    border: "none",
    padding: "12px",
    borderRadius: 8,
    width: "100%",
    cursor: "pointer",
    fontWeight: 600,
  },
};

/* ================= INFO CARD ================= */
function InfoCard({ label, value }) {
  return (
    <div style={styles.card}>
      <p style={{ margin: 0, fontSize: 12, color: "#666" }}>{label}</p>
      <h3 style={{ margin: 0 }}>{value}</h3>
    </div>
  );
}