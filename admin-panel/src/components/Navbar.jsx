// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function Navbar() {
//   const { logout } = useAuth();
//   const user = JSON.parse(localStorage.getItem("user") || "null");

//   return (
//     <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-2">

      
//       <Link to="/">🏠</Link>
//       <Link to="/team">👥</Link>
//       <Link to="/meeting">📅</Link>
//       <Link to="/referral">🤝</Link>
//       <Link to="/reports">📊</Link>
//       {user?.role === "ADMIN" && (
//         <>
//           <Link to="/admin">👑</Link>
//         </>
//       )}
//       <Link to="/profile">👤</Link>
//       <button onClick={logout}>🚪</button>


//     </div>
//   );
// }

import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { logout } = useAuth();
  const user = JSON.parse(localStorage.getItem("user") || "null");
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={styles.navbar}>

      <NavItem to="/" icon="🏠" active={isActive("/")} />
      <NavItem to="/team" icon="👥" active={isActive("/team")} />
      <NavItem to="/meeting" icon="📅" active={isActive("/meeting")} />
      <NavItem to="/referral" icon="🤝" active={isActive("/referral")} />
      <NavItem to="/reports" icon="📊" active={isActive("/reports")} />

      {user?.role === "ADMIN" && (
        <NavItem
          to="/admin"
          icon="👑"
          active={isActive("/admin")}
        />
      )}

      <NavItem
        to="/profile"
        icon="👤"
        active={isActive("/profile")}
      />

      {/* <button onClick={handleLogout} style={styles.logout}>
        🚪
      </button> */}

    </div>
  );
}

/* ================= NAV ITEM ================= */
function NavItem({ to, icon, active }) {
  return (
    <Link to={to} style={active ? styles.activeItem : styles.item}>
      {icon}
    </Link>
  );
}

/* ================= STYLES ================= */
const styles = {
  navbar: {
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    background: "#fff",
    borderTop: "1px solid #e5e7eb",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    zIndex: 50,
  },

  item: {
    fontSize: 20,
    padding: "6px 10px",
    borderRadius: 10,
    color: "#666",
    textDecoration: "none",
  },

  activeItem: {
    fontSize: 20,
    padding: "6px 10px",
    borderRadius: 10,
    background: "#2b1247",
    color: "#fff",
    textDecoration: "none",
  },

  logout: {
    fontSize: 18,
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "#ef4444",
  },
};