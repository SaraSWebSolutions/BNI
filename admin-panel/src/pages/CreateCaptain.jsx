import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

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
      await API.post("/team/captain-create", {
        name,
        mobile,
        email,
      });

      alert("Captain created successfully");
      navigate("/team");
    } catch (err) {
      alert("Failed to create captain");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <BackButton title="Create Captain" />

      {/* CARD */}
      <div style={styles.card}>
        <h2 style={styles.title}>New Captain</h2>
        <p style={styles.subText}>
          Add captain details for your team
        </p>

        <input
          style={styles.input}
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          style={loading ? styles.disabledBtn : styles.button}
          onClick={save}
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Captain"}
        </button>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f6fa",
    padding: 16,
  },

  card: {
    maxWidth: 600,
    margin: "20px auto",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 18,
    boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
  },

  title: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    color: "#2b1247",
  },

  subText: {
    marginTop: 4,
    marginBottom: 16,
    fontSize: 13,
    color: "#6b7280",
  },

  input: {
    width: "100%",
    padding: 10,
    marginBottom: 12,
    borderRadius: 8,
    border: "1px solid #e5e7eb",
    fontSize: 14,
    outline: "none",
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

  disabledBtn: {
    width: "100%",
    padding: 12,
    background: "#9ca3af",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "not-allowed",
  },
};