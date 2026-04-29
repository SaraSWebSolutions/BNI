import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

export default function TeamList() {
  const [teams, setTeams] = useState([]);
  const [page, setPage] = useState(1);
  const limit = 5;
  const navigate = useNavigate();

  const fetchTeams = async () => {
    try {
      const res = await API.get("/team", {
        params: { page, limit },
      });

      setTeams(res.data?.data || []);
    } catch (err) {
      console.log(err);
      setTeams([]);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, [page]);

  const deleteTeam = async (id) => {
    if (!window.confirm("Delete this team?")) return;

    await API.delete(`/team/${id}`);
    fetchTeams();
  };
  const safeMembers = teams.members?.filter(Boolean) || [];

  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center">
        <BackButton title="Teams" />

        <button
          className="bg-primary text-white px-3 py-2 rounded"
            onClick={() => navigate("/team/create")}
        >
          + Create
        </button>
      </div>

      {/* <button
        className="flex-1 bg-primary text-white p-2 rounded"
        onClick={() => navigate(`/team/members`)}
        onClick={() => navigate(`/team/${team._id}/members`)}
      >
        + Members
      </button> */}

      {teams.map((team) => (
        <div key={team._id} className="bg-white p-4 rounded-xl shadow">
          <h3 className="font-semibold text-primary">{team.name}</h3>

          <div className="flex gap-2 mt-2">
            <button
              className="flex-1 bg-blue-500 text-white p-2 rounded"
              onClick={() => navigate(`/team/${team._id}/members`)}
            >
              View Members
            </button>

            <button
              className="flex-1 bg-yellow-500 text-white p-2 rounded"
              onClick={() => navigate(`/team/edit/${team._id}`)}
            >
              Edit
            </button>

            <button
              className="flex-1 bg-red-500 text-white p-2 rounded"
              onClick={() => deleteTeam(team._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      <div className="flex justify-between">
        <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
          Prev
        </button>

        <span>Page {page}</span>

        <button onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>
    </div>
  );
}
