import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

export default function EditTeam() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [captain, setCaptain] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchTeam();
    API.get("/users").then(res => setUsers(res.data));
  }, []);

  const fetchTeam = async () => {
    const res = await API.get(`/team/${id}`);

    setName(res.data.name);

    // FIX: handle populated object
    setCaptain(res.data.captain?._id || res.data.captain || "");
  };

  const update = async () => {
    await API.put(`/team/${id}`, {
      name,
      captain
    });
    alert("Team Updated");

    navigate("/team");
  };

  return (
    <div className="p-4 space-y-4">

      <BackButton title="Edit Team" />

      <input
        className="w-full p-3 border rounded-lg"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
        className="w-full p-3 border rounded-lg"
        value={captain}
        onChange={(e) => setCaptain(e.target.value)}
      >
        <option value="">Select Captain</option>
        {users.map(u => (
          <option key={u._id} value={u._id}>
            {u.mobile}
          </option>
        ))}
      </select>

      <button
        className="w-full bg-primary text-white p-3 rounded-lg"
        onClick={update}
      >
        Update Team
      </button>

    </div>
  );
}