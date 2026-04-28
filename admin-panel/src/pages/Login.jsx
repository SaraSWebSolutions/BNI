// import { useState, useEffect } from "react";
// import API from "../api/axios";

// export default function Login() {
//   const [mobile, setMobile] = useState("");
//   const [otp, setOtp] = useState("");
//   const [otpSent, setOtpSent] = useState(false);

//   useEffect(() => {
//     if (mobile.length !== 10) return;

//     const timer = setTimeout(async () => {
//       try {
//         await API.post("/auth/send-otp", { mobile });
//         setOtpSent(true);
//         alert("OTP Sent");
//       } catch (err) {
//         console.log(err);
//       }
//     }, 700);

//     return () => clearTimeout(timer);
//   }, [mobile]);

//   const verifyOtp = async () => {
//     try {
//       const res = await API.post("/auth/verify-otp", { mobile, otp });
//       localStorage.setItem("token", res.data.token);
//       window.location.href = "/";
//     } catch (err) {
//       alert("Invalid OTP");
//     }
//   };

//   return (
//     <div className="p-4 space-y-4">

//       <input
//         className="w-full p-3 border rounded-lg"
//         placeholder="Enter Mobile"
//         value={mobile}
//         onChange={(e) => setMobile(e.target.value)}
//       />

//       {otpSent && (
//         <>
//           <input
//             className="w-full p-3 border rounded-lg"
//             placeholder="Enter OTP"
//             value={otp}
//             onChange={(e) => setOtp(e.target.value)}
//           />

//           <button
//             className="w-full bg-primary text-white p-3 rounded-lg"
//             onClick={verifyOtp}
//           >
//             Login
//           </button>
//         </>
//       )}

//     </div>
//   );
// }
import React, { useState } from "react";

const Login = () => {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState("");

  const handleSendOtp = async () => {
    try {
      // send OTP logic here
      setOtpSent(true);
      setError("");
    } catch (err) {
      setError("Failed to send OTP");
    }
  };

  const handleLogin = async () => {
    try {
      // login logic here
      setError("");
    } catch (err) {
      setError("Login failed");
    }
  };

  return (
    <div className="p-4 space-y-4">
      {error && <div className="text-red-500">{error}</div>}
      <input
        className="w-full p-3 border rounded-lg"
        placeholder="Enter Mobile"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
      />
      {otpSent && (
        <>
          <input
            className="w-full p-3 border rounded-lg"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <button
            className="w-full p-3 bg-blue-500 text-white rounded-lg"
            onClick={handleLogin}
          >
            Login
          </button>
        </>
      )}
      {!otpSent && (
        <button
          className="w-full p-3 bg-blue-500 text-white rounded-lg"
          onClick={handleSendOtp}
        >
          Send OTP
        </button>
      )}
    </div>
  );
};

export default Login;