// import React, { useState } from "react";
// import API from "../api/axios";
// import {toast} from 'react-hot-toast';

// const Login = () => {
//   const [mobile, setMobile] = useState("");
//   const [otp, setOtp] = useState("");
//   const [otpSent, setOtpSent] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSendOtp = async () => {
//     if (mobile.length !== 10) {
//       return setError("Enter valid mobile number");
//     }

//     try {
//       setLoading(true);
//       const res = await API.post("/auth/send-otp", { mobile });

//       setOtpSent(true);
//       setError("");
//       toast.success("OTP sent successfully 📱");
//     } catch (err) {
//       setError("Failed to send OTP");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleLogin = async () => {
//     try {
//       setLoading(true);

//       const res = await API.post("/auth/verify-otp", { mobile, otp });

//       if (!res.data.token || !res.data.user) {
//         setError("Invalid response from server");
//         return;
//       }
//       toast.success("Login successful 🎉");

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("user", JSON.stringify(res.data.user));

//       window.location.href = "/";
//     } catch (err) {
//       setError("Invalid OTP ❌");
//       toast.error("Invalid OTP ❌");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>
//         {/* HEADER */}
//         <h2 style={styles.title}>Welcome Back</h2>
//         <p style={styles.subText}>Login using your mobile number</p>

//         {/* ERROR */}
//         {error && <div style={styles.error}>{error}</div>}

//         {/* MOBILE */}
//         <input
//           style={styles.input}
//           placeholder="Enter Mobile Number"
//           value={mobile}
//           onChange={(e) => setMobile(e.target.value)}
//         />

//         {/* SEND OTP */}
//         {!otpSent && (
//           <button
//             style={styles.button}
//             onClick={handleSendOtp}
//             disabled={loading}
//           >
//             {loading ? "Sending..." : "Send OTP"}
//           </button>
//         )}

//         {/* OTP SECTION */}
//         {otpSent && (
//           <>
//             <input
//               style={styles.input}
//               placeholder="Enter OTP"
//               value={otp}
//               onChange={(e) => setOtp(e.target.value)}
//             />

//             <button
//               style={styles.button}
//               onClick={handleLogin}
//               disabled={loading}
//             >
//               {loading ? "Logging in..." : "Login"}
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Login;

// /* ================= STYLES ================= */
// const styles = {
//   page: {
//     minHeight: "100vh",
//     background: "#f5f6fa",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 16,
//   },

//   card: {
//     width: "100%",
//     maxWidth: 420,
//     background: "#fff",
//     border: "1px solid #e5e7eb",
//     borderRadius: 12,
//     padding: 20,
//     boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
//   },

//   title: {
//     margin: 0,
//     color: "#111",
//   },

//   subText: {
//     marginTop: 4,
//     marginBottom: 16,
//     fontSize: 13,
//     color: "#666",
//   },

//   input: {
//     width: "100%",
//     padding: 12,
//     marginBottom: 12,
//     borderRadius: 8,
//     border: "1px solid #ddd",
//     outline: "none",
//     fontSize: 14,
//   },

//   button: {
//     width: "100%",
//     padding: 12,
//     background: "#2b1247",
//     color: "#fff",
//     border: "none",
//     borderRadius: 8,
//     cursor: "pointer",
//     fontWeight: 600,
//   },

//   error: {
//     background: "#fee2e2",
//     color: "#b91c1c",
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 10,
//     fontSize: 13,
//   },
// };

import React, { useState, useEffect } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

const Login = () => {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  // 🔐 OTP for UI display (DEV ONLY)
  const [debugOtp, setDebugOtp] = useState("");

  // ⏱ TIMER (60 sec)
  useEffect(() => {
    let interval;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timer]);

  // 📩 SEND OTP
  const handleSendOtp = async () => {
    if (mobile.length !== 10) {
      return toast.error("Enter valid 10-digit mobile number");
    }

    const t = toast.loading("Sending OTP...");

    try {
      setLoading(true);

      const res = await API.post("/auth/send-otp", { mobile });

      setOtpSent(true);
      setTimer(60);
      setOtp("");

      // ✅ SHOW OTP IN UI
      setDebugOtp(res.data.otp);

      toast.dismiss(t);
      toast.success("OTP sent successfully 📱");
    } catch (err) {
      toast.dismiss(t);
      toast.error(err.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // 🔑 VERIFY OTP
  const handleLogin = async () => {
    if (otp.length !== 6) {
      return toast.error("Enter valid 6-digit OTP");
    }

    const t = toast.loading("Verifying OTP...");

    try {
      setLoading(true);

      const res = await API.post("/auth/verify-otp", {
        mobile,
        otp,
      });

      toast.dismiss(t);
      toast.success("Login successful 🎉");

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      window.location.href = "/";
    } catch (err) {
      toast.dismiss(t);
      toast.error(err.response?.data?.message || "Invalid OTP ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subText}>Login using your mobile number</p>

        {/* MOBILE */}
        <input
          style={styles.input}
          placeholder="Enter Mobile Number"
          value={mobile}
          maxLength={10}
          onChange={(e) => setMobile(e.target.value)}
        />

        {/* SEND OTP */}
        {!otpSent && (
          <button
            style={styles.button}
            onClick={handleSendOtp}
            disabled={loading}
          >
            Send OTP
          </button>
        )}

        {/* OTP SECTION */}
        {otpSent && (
          <>
            {/* 🔐 DEBUG OTP DISPLAY */}
            {debugOtp && (
              <div style={styles.otpBox}>
                🔐 OTP (DEV): <b>{debugOtp}</b>
              </div>
            )}

            <input
              style={styles.input}
              placeholder="Enter OTP"
              value={otp}
              maxLength={6}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button
              style={styles.button}
              onClick={handleLogin}
              disabled={loading}
            >
              Login
            </button>

            {/* TIMER */}
            <div style={styles.timer}>
              {timer > 0 ? (
                <span>Resend OTP in {timer}s</span>
              ) : (
                <span style={styles.resend} onClick={handleSendOtp}>
                  Resend OTP
                </span>
              )}
            </div>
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
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f6fa",
  },

  card: {
    width: 360,
    padding: 20,
    borderRadius: 10,
    background: "#fff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  title: {
    margin: 0,
    color: "#111",
  },

  subText: {
    marginBottom: 15,
    fontSize: 13,
    color: "#666",
  },

  input: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    border: "1px solid #ccc",
    borderRadius: 6,
    outline: "none",
  },

  button: {
    width: "100%",
    padding: 10,
    background: "#2b1247",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: "bold",
  },

  timer: {
    marginTop: 10,
    textAlign: "center",
    fontSize: 13,
    color: "#666",
  },

  resend: {
    color: "#2b1247",
    fontWeight: 600,
    cursor: "pointer",
  },

  otpBox: {
    background: "#e0f2fe",
    color: "#0369a1",
    padding: 8,
    borderRadius: 6,
    marginBottom: 10,
    textAlign: "center",
    fontWeight: 600,
  },
};