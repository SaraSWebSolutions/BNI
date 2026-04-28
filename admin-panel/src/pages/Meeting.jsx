import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";

export default function Meeting() {
  const [form, setForm] = useState({
    team: "",
    date: "",
    time: "",
    location: ""
  });

  const [teams, setTeams] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/team")
      .then(res => setTeams(res.data.data || []))
      .catch(console.log);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const save = async () => {
    try {
      await API.post("/meeting", form);
      alert("Meeting Created");
      navigate("/meeting");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="p-4 pb-16 space-y-4">

      <BackButton title="Create Meeting" />

      {/* Team */}
      <select
        name="team"
        className="w-full p-3 border rounded-lg"
        value={form.team}
        onChange={handleChange}
      >
        <option value="">Select Team</option>
        {teams.map(t => (
          <option key={t._id} value={t._id}>{t.name}</option>
        ))}
      </select>

      <input
        type="date"
        name="date"
        className="w-full p-3 border rounded-lg"
        value={form.date}
        onChange={handleChange}
      />

      <input
        type="time"
        name="time"
        className="w-full p-3 border rounded-lg"
        value={form.time}
        onChange={handleChange}
      />

      <input
        type="text"
        name="location"
        placeholder="Enter Meeting Location"
        className="w-full p-3 border rounded-lg"
        value={form.location}
        onChange={handleChange}
      />

      <button
        className="w-full bg-primary text-white p-3 rounded-lg"
        onClick={save}
      >
        Save Meeting
      </button>

      <Navbar />
    </div>
  );
}