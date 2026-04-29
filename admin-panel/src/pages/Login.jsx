// import React, { useState } from "react";
// import API from "../api/axios";

// const Login = () => {
//   const [mobile, setMobile] = useState("");
//   const [otp, setOtp] = useState("");
//   const [otpSent, setOtpSent] = useState(false);
//   const [error, setError] = useState("");

//   const handleSendOtp = async () => {
//     if (mobile.length !== 10) {
//       return setError("Enter valid mobile number");
//     }

//     try {
//       const res = await API.post("/auth/send-otp", { mobile });

//       console.log("Backend response:", res.data);

//       setOtpSent(true);
//       setError("");
//       alert("OTP Sent ✅");
//     } catch (err) {
//       console.log(err);
//       setError("Failed to send OTP");
//     }
//   };

//   const handleLogin = async () => {
//     try {
//       const res = await API.post("/auth/verify-otp", { mobile, otp });

//       if (!res.data.token || !res.data.user) {
//         setError("Login failed ❌ Invalid response from server");
//         return;
//       }

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("user", JSON.stringify(res.data.user));

//       window.location.href = "/";
//     } catch (err) {
//       console.log(err);
//       setError("Invalid OTP ❌");
//     }
//   };

//   return (
//     <div className="p-4 space-y-4">
//       {error && <div className="text-red-500">{error}</div>}

//       <input
//         className="w-full p-3 border rounded-lg"
//         placeholder="Enter Mobile Number"
//         value={mobile}
//         onChange={(e) => setMobile(e.target.value)}
//       />

//       {!otpSent && (
//         <button
//           className="w-full p-3 bg-blue-500 text-white rounded-lg"
//           onClick={handleSendOtp}
//         >
//           Send OTP
//         </button>
//       )}

//       {otpSent && (
//         <>
//           <input
//             className="w-full p-3 border rounded-lg"
//             placeholder="Enter OTP"
//             value={otp}
//             onChange={(e) => setOtp(e.target.value)}
//           />

//           <button
//             className="w-full p-3 bg-blue-500 text-white rounded-lg"
//             onClick={handleLogin}
//           >
//             Login
//           </button>
//         </>
//       )}
//     </div>
//   );
// };

// export default Login;
import React, { useState } from "react";
import API from "../api/axios";

const Login = () => {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async () => {
    if (mobile.length !== 10) {
      return setError("Enter valid mobile number");
    }

    try {
      setLoading(true);
      const res = await API.post("/auth/send-otp", { mobile });

      setOtpSent(true);
      setError("");
      alert("OTP Sent ✅");
    } catch (err) {
      setError("Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    try {
      setLoading(true);

      const res = await API.post("/auth/verify-otp", { mobile, otp });

      if (!res.data.token || !res.data.user) {
        setError("Invalid response from server");
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      window.location.href = "/";
    } catch (err) {
      setError("Invalid OTP ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* HEADER */}
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subText}>Login using your mobile number</p>

        {/* ERROR */}
        {error && <div style={styles.error}>{error}</div>}

        {/* MOBILE */}
        <input
          style={styles.input}
          placeholder="Enter Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        {/* SEND OTP */}
        {!otpSent && (
          <button
            style={styles.button}
            onClick={handleSendOtp}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send OTP"}
          </button>
        )}

        {/* OTP SECTION */}
        {otpSent && (
          <>
            <input
              style={styles.input}
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button
              style={styles.button}
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;

/* ================= STYLES ================= */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f6fa",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },

  card: {
    width: "100%",
    maxWidth: 420,
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 20,
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
  },

  title: {
    margin: 0,
    color: "#111",
  },

  subText: {
    marginTop: 4,
    marginBottom: 16,
    fontSize: 13,
    color: "#666",
  },

  input: {
    width: "100%",
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    border: "1px solid #ddd",
    outline: "none",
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

  error: {
    background: "#fee2e2",
    color: "#b91c1c",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    fontSize: 13,
  },
};