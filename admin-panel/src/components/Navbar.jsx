import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { logout } = useAuth();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-2">

      
      <Link to="/">🏠</Link>
      <Link to="/team">👥</Link>
      <Link to="/meeting">📅</Link>
      <Link to="/referral">🤝</Link>
      <Link to="/reports">📊</Link>
      {user?.role === "ADMIN" && (
        <>
          <Link to="/admin">👑</Link>
        </>
      )}
      <Link to="/profile">👤</Link>
      <button onClick={logout}>🚪</button>


    </div>
  );
}