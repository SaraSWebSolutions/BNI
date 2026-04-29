import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) {
    return (
      <div style={{ padding: 20 }}>
        <h2>❌ No user logged in</h2>
        <p>Please login again</p>
        <button onClick={() => navigate("/")}>
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>👤 Profile</h2>

      <p><b>Mobile:</b> {user.mobile}</p>
      <p><b>Role:</b> {user.role}</p>

      <button onClick={handleLogout} style={{ marginTop: 10 }}>
        Logout
      </button>
    </div>
  );
}