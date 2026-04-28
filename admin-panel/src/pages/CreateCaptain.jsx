import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios"; 

export default function CreateCaptain() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const save = async () => {
    if (!name || !mobile || !email) {
      alert("All fields are required");
      return;
    }
    setLoading(true);
    try {
      await API.post("/captain/create", { name, mobile, email });
      alert("Captain created");
      navigate("/dashboard");
    } catch (err) {
      alert("Failed to create captain");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 space-y-4">
      <h2 className="text-xl font-bold">Create Captain</h2>
      <input
        className="w-full p-2 border rounded"
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <input
        className="w-full p-2 border rounded"
        placeholder="Mobile"
        value={mobile}
        onChange={e => setMobile(e.target.value)}
      />
      <input
        className="w-full p-2 border rounded"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <button
        className="w-full p-2 bg-blue-600 text-white rounded"
        onClick={save}
        disabled={loading}
      >
        {loading ? "Creating..." : "Create Captain"}
      </button>
    </div>
  );
}