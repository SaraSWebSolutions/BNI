import { useEffect, useState } from "react";
import API from "../api/axios";

export default function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/admin/dashboard").then(res => setData(res.data));
  }, []);

  if (!data) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-4 space-y-4">

      <h2 className="text-lg font-bold text-primary">
        Admin Dashboard
      </h2>

      <div className="grid grid-cols-2 gap-3">

        <div className="bg-white p-3 rounded shadow">
          Teams: {data.totalTeams}
        </div>

        <div className="bg-white p-3 rounded shadow">
          Meetings: {data.totalMeetings}
        </div>

        <div className="bg-white p-3 rounded shadow">
          Referrals: {data.totalReferrals}
        </div>

        <div className="bg-white p-3 rounded shadow">
          TYFCB: ₹{data.totalTYFCB}
        </div>

      </div>

      <div className="bg-white p-4 rounded shadow">
        <p className="text-sm text-gray-500">Top Team</p>
        <p className="text-lg font-semibold text-primary">
          {data.topTeam}
        </p>
      </div>

    </div>
  );
}