// import React, { useState } from "react";

// const Login = () => {
//   const [mobile, setMobile] = useState("");
//   const [otp, setOtp] = useState("");
//   const [otpSent, setOtpSent] = useState(false);
//   const [error, setError] = useState("");

//   const handleSendOtp = async () => {
//     try {
//       // send OTP logic here
//       setOtpSent(true);
//       setError("");
//       alert("OTP Sent");
//       console.log("OTP sent to", mobile);
//       console.log("Simulated OTP: ", otp);
//     } catch (err) {
//       setError("Failed to send OTP");
//     }
//   };

//   const handleLogin = async () => {
//     try {
//       // login logic here
//       setError("");
//     } catch (err) {
//       setError("Login failed");
//     }
//   };

//   return (
//     <div className="p-4 space-y-4">
//       {error && <div className="text-red-500">{error}</div>}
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
//             className="w-full p-3 bg-blue-500 text-white rounded-lg"
//             onClick={handleLogin}
//           >
//             Login
//           </button>
//         </>
//       )}
//       {!otpSent && (
//         <button
//           className="w-full p-3 bg-blue-500 text-white rounded-lg"
//           onClick={handleSendOtp}
//         >
//           Send OTP
//         </button>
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

  const handleSendOtp = async () => {
    if (mobile.length !== 10) {
      return setError("Enter valid mobile number");
    }

    try {
      const res = await API.post("/auth/send-otp", { mobile });

      console.log("Backend response:", res.data);

      setOtpSent(true);
      setError("");
      alert("OTP Sent ✅");
    } catch (err) {
      console.log(err);
      setError("Failed to send OTP");
    }
  };

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/verify-otp", { mobile, otp });

      if (!res.data.token || !res.data.user) {
        setError("Login failed ❌ Invalid response from server");
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      window.location.href = "/";
    } catch (err) {
      console.log(err);
      setError("Invalid OTP ❌");
    }
  };

  return (
    <div className="p-4 space-y-4">
      {error && <div className="text-red-500">{error}</div>}

      <input
        className="w-full p-3 border rounded-lg"
        placeholder="Enter Mobile Number"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
      />

      {!otpSent && (
        <button
          className="w-full p-3 bg-blue-500 text-white rounded-lg"
          onClick={handleSendOtp}
        >
          Send OTP
        </button>
      )}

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
    </div>
  );
};

export default Login;
