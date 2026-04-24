import { useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";

export default function Referral() {
  const [data, setData] = useState({});

  const submit = async () => {
    await API.post("/referral", data);
    alert("Submitted");
  };

  return (
    <div className="p-4 pb-16 space-y-4">

      <input className="w-full p-3 border rounded-lg"
        placeholder="Referrals"
        onChange={(e)=>setData({...data, referrals:e.target.value})} />

      <input className="w-full p-3 border rounded-lg"
        placeholder="Visitors"
        onChange={(e)=>setData({...data, visitors:e.target.value})} />

      <input className="w-full p-3 border rounded-lg"
        placeholder="TYFCB"
        onChange={(e)=>setData({...data, tyfcbValue:e.target.value})} />

      <textarea className="w-full p-3 border rounded-lg"
        placeholder="Ask"
        onChange={(e)=>setData({...data, ask:e.target.value})} />

      <button className="w-full bg-purple-600 text-white p-3 rounded-lg" onClick={submit}>
        Submit
      </button>

      <Navbar />
    </div>
  );
}