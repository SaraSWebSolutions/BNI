import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

export default function EditMeeting() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [teams, setTeams] = useState([]);

  const [form, setForm] = useState({
    team: "",
    date: "",
    time: "",
    location: ""
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMeeting();
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    const res = await API.get("/team");
    setTeams(res.data.data || []);
  };

  const fetchMeeting = async () => {
    try {
      const res = await API.get(`/meeting/${id}`);

      setForm({
        team: res.data.team || "",
        date: res.data.date?.split("T")[0] || "",
        time: res.data.time || "",
        location: res.data.location || ""
      });

    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const update = async () => {
    try {
      setLoading(true);

      await API.put(`/meeting/${id}`, form);

      alert("Updated successfully");
      navigate("/meeting");

    } catch (err) {
      alert("Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-3">
      <BackButton title="Edit Meeting" />
      <h2 className="text-xl font-bold">Edit Meeting</h2>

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
        value={form.date}
        onChange={handleChange}
        className="border p-2 w-full"
      />

      <input
        type="time"
        name="time"
        value={form.time}
        onChange={handleChange}
        className="border p-2 w-full"
      />

      <input
        name="location"
        value={form.location}
        onChange={handleChange}
        className="border p-2 w-full"
      />

      <button
        onClick={update}
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 w-full rounded"
      >
        {loading ? "Updating..." : "Update Meeting"}
      </button>
    </div>
  );
}