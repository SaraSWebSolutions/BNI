import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

export default function TeamList() {
    const [teams, setTeams] = useState([]);
    const [page, setPage] = useState(1);
    const limit = 5;
    const navigate = useNavigate();

    // const fetchTeams = async () => {
    //     const res = await API.get("/team", {
    //         params: { page, limit }
    //     });

    //     setTeams(res.data.data || []);
    // };
    const fetchTeams = async () => {
        try {
          const res = await API.get("/team",{
            params: { page, limit }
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

            {teams.map(team => (

                <div key={team._id} className="bg-white p-4 rounded shadow">

                    <h3 className="font-bold text-primary">
                        {team.name}
                    </h3>

                    {/* <p className="text-sm text-gray-600">
            Captain: {team.captain?.name || "Not set"}
          </p>
          {team.members?.filter(Boolean).map((m) => (
            <div key={m._id}>
                {m?.name || m?.mobile || "Unknown User"}
            </div>
            ))}

          <p className="text-sm text-gray-500">
            Members: {team.members?.length || 0}
          </p> */}
                    <p className="text-sm text-gray-600">
                        Captain: {team.captain?.name || "Not set"}
                    </p>

                    <p className="text-sm text-gray-500">
                        Members: {safeMembers.length}
                    </p>

                    {safeMembers.map((m) => (
                        <div key={m._id}>
                            {m?.name || m?.mobile || "Unknown User"}
                        </div>
                    ))}

                    <div className="flex gap-2 mt-2">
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
                <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>
                    Prev
                </button>

                <span>Page {page}</span>

                <button onClick={() => setPage(p => p + 1)}>
                    Next
                </button>
            </div>

        </div>
    );
}