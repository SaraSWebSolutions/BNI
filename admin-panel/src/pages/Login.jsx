import { useState } from "react";
import API from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");

  const sendOtp = async () => {
    await API.post("/auth/send-otp", { mobile });
    alert("OTP: 1234");
  };

  const verifyOtp = async () => {
    const res = await API.post("/auth/verify-otp", { mobile, otp });
    login(res.data.token);
  };

  return (
    <div className="p-4 space-y-4">
      <input
        className="w-full p-3 border rounded-lg"
        placeholder="Mobile"
        onChange={(e) => setMobile(e.target.value)}
      />

      <button className="w-full bg-blue-600 text-white p-3 rounded-lg" onClick={sendOtp}>
        Send OTP
      </button>

      <input
        className="w-full p-3 border rounded-lg"
        placeholder="OTP"
        onChange={(e) => setOtp(e.target.value)}
      />

      <button className="w-full bg-green-600 text-white p-3 rounded-lg" onClick={verifyOtp}>
        Login
      </button>
    </div>
  );
}