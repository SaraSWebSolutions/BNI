import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

export default function TeamDetails() {
  const { id } = useParams();
  const [team, setTeam] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchTeam();
  }, [id]);

  useEffect(() => {
    API.get(`/team/${id}`).then(res => setTeam(res.data));
    API.get("/users").then(res => setUsers(res.data));
  }, []);

  const fetchTeam = async () => {
    try {
      const res = await API.get(`/team/${id}`);
      setTeam(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addMember = async (userId) => {
    await API.post("/team/add-member", {
      teamId: id,
      userId
    });

    const res = await API.get(`/team/${id}`);
    setTeam(res.data);
  };

  const removeMember = async (userId) => {
    await API.post("/team/remove-member", {
      teamId: id,
      userId
    });

    const res = await API.get(`/team/${id}`);
    setTeam(res.data);
  };

  if (!team) {
    return (
      <div className="p-4 text-center text-gray-500">
        Loading team...
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">

      <BackButton title="Team Details" />

      <div className="bg-white p-4 rounded-xl shadow space-y-3">

        {/* Team Name */}
        <h2 className="text-xl font-bold text-primary">
          {team.name}
        </h2>

        {/* Captain */}
        <p className="text-gray-600">
          <span className="font-semibold">Captain:</span>{" "}
          {team.captain?.name || team.captain?.mobile || "N/A"}
        </p>

        {/* Members */}
        <div>
          <p className="font-semibold text-gray-700">
            Members ({team.members?.length || 0})
          </p>

          <div className="mt-2 space-y-1">
            {team.members?.map((m, index) => (
              <div>
                <div
                  key={m._id || index}
                  className="text-sm bg-gray-100 p-2 rounded"
                >
                  {m.name || m.mobile || "User"}
                </div>

                <button
                  className="text-red-500"
                  onClick={() => removeMember(m.user._id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white p-3 rounded shadow">
            <h3 className="font-bold mb-2">Add Member</h3>

            {users.map(u => (
              <div key={u._id} className="flex justify-between p-2">
                <span>{u.name}</span>

                <button
                  className="bg-green-500 text-white px-2 py-1 rounded"
                  onClick={() => addMember(u._id)}
                >
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}