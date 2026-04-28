import { useNavigate } from "react-router-dom";
export default function TeamCard({ team, onDelete }) {

    const navigate = useNavigate();
    return (
        <div className="bg-white p-4 rounded-xl shadow space-y-2">

            <div onClick={() => navigate(`/team/${team._id}`)}>
                <h2 className="text-lg font-semibold text-primary">
                    {team.name}
                </h2>

                <p className="text-sm text-gray-600">
                    Captain: {team.captain || "N/A"}
                </p>
            </div>

            <div className="flex gap-2 pt-2">
                <button
                    className="flex-1 bg-yellow-500 text-white p-2 rounded"
                    onClick={() => navigate(`/team/edit/${team._id}`)}
                >
                    Edit
                </button>

                <button
                    className="flex-1 bg-red-500 text-white p-2 rounded"
                    onClick={() => onDelete(team._id)}
                >
                    Delete
                </button>
            </div>

        </div>
    );
}