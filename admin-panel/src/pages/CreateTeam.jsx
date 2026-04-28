import { useState, useEffect } from "react";
import API from "../api/axios";
import BackButton from "../components/BackButton";
import { useNavigate } from "react-router-dom";

export default function CreateTeam() {
  const [name, setName] = useState("");
  const [users, setUsers] = useState([]);
  const [captain, setCaptain] = useState("");
  const [members, setMembers] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    API.get("/users").then(res => setUsers(res.data));
  }, []);

  const toggleMember = (id) => {
    setMembers(prev =>
      prev.includes(id)
        ? prev.filter(m => m !== id)
        : [...prev, id]
    );
  };

  const save = async () => {
    if (!name) return alert("Team name required");
    if (!captain) return alert("Select captain");

    try {
      await API.post("/team", {
        name,
        captain,
        members
      });

      alert("Team Created");
      navigate("/team");

    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="p-4 space-y-4">

      <BackButton title="Create Team" />

      <input
        className="w-full p-3 border rounded-lg"
        placeholder="Team Name"
        onChange={(e) => setName(e.target.value)}
      />

      {/* Captain */}
      <select
        className="w-full p-3 border rounded-lg"
        onChange={(e) => setCaptain(e.target.value)}
      >
        <option value="">Select Captain</option>
        {users.map(u => (
          <option key={u._id} value={u._id}>
            {u.mobile}
          </option>
        ))}
      </select>

      {/* Members */}
      <div className="space-y-2">
        <p className="font-semibold">Select Members</p>

        {users.map(u => (
          <label key={u._id} className="flex gap-2">
            <input
              type="checkbox"
              checked={members.includes(u._id)}
              onChange={() => toggleMember(u._id)}
            />
            {u.mobile}
          </label>
        ))}
      </div>

      <button
        className="w-full bg-primary text-white p-3 rounded-lg"
        onClick={save}
      >
        Create Team
      </button>

    </div>
  );
}