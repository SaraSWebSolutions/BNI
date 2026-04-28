import { useEffect, useState } from "react";
import API from "../api/axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";

import { getWeekRange, getMonthRange } from "../utils/dateFilters";
import BackButton from "../components/BackButton";

export default function Reports() {
  const [teams, setTeams] = useState([]);
  const [teamId, setTeamId] = useState("");
  const [data, setData] = useState(null);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  
  useEffect(() => {
    API.get("/team")
      .then(res => setTeams(res.data.data || []))
      .catch(() => setTeams([]));
  }, []);

  
  const fetchReport = async (start = startDate, end = endDate) => {
    try {
      if (!teamId) {
        alert("Select team first");
        return;
      }
  
      if (!start || !end) {
        alert("Select date range");
        return;
      }
  
      const res = await API.get("/report", {
        params: {
          teamId,
          startDate: start,
          endDate: end
        }
      });
  
      setData(res.data || null);
    } catch (err) {
      console.log(err);
      setData(null);
    }
  };

 
  const applyWeekly = () => {
    const { start, end } = getWeekRange();

    const s = start.toISOString().slice(0, 10);
    const e = end.toISOString().slice(0, 10);

    setStartDate(s);
    setEndDate(e);

    fetchReport(s, e);
  };

  
  const applyMonthly = () => {
    const { start, end } = getMonthRange();

    const s = start.toISOString().slice(0, 10);
    const e = end.toISOString().slice(0, 10);

    setStartDate(s);
    setEndDate(e);

    fetchReport(s, e);
  };

  return (
    <div className="p-4 pb-16 space-y-4">

      <BackButton title="Reports" />

      {/* Team Select */}
      <select
        className="w-full p-3 border rounded-lg"
        onChange={(e) => setTeamId(e.target.value)}
      >
        <option value="">Select Team</option>

        {Array.isArray(teams) &&
          teams.map(t => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
      </select>

      {/* Filters */}
      <div className="flex gap-2">

        <button
          className="flex-1 bg-primary text-white p-2 rounded-lg"
          onClick={applyWeekly}
        >
          This Week
        </button>

        <button
          className="flex-1 bg-purple-300 text-black p-2 rounded-lg"
          onClick={applyMonthly}
        >
          This Month
        </button>

      </div>

      <input
        type="date"
        className="w-full p-3 border rounded-lg"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
      />

      <input
        type="date"
        className="w-full p-3 border rounded-lg"
        value={endDate}
        onChange={(e) => setEndDate(e.target.value)}
      />

      <button
        className="w-full bg-primary text-white p-3 rounded-lg"
        onClick={() => fetchReport()}
      >
        Generate Report
      </button>

      {/* Totals */}
      {data && (
        <div className="grid grid-cols-2 gap-3">

          <div className="bg-white p-3 rounded shadow">
            Referrals: {data?.totals?.totalReferrals || 0}
          </div>

          <div className="bg-white p-3 rounded shadow">
            Visitors: {data?.totals?.totalVisitors || 0}
          </div>

          <div className="bg-white p-3 rounded shadow">
            TYFCB: ₹{data?.totals?.totalTYFCB || 0}
          </div>

        </div>
      )}

      {/* Line Chart */}
      {data && (
        <div className="bg-white p-3 rounded shadow">
          <h3 className="text-sm font-semibold mb-2">TYFCB Trend</h3>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data?.chart || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="tyfcb" stroke="#7C3AED" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Bar Chart */}
      {data && (
        <div className="bg-white p-3 rounded shadow">
          <h3 className="text-sm font-semibold mb-2">
            Referrals vs Visitors
          </h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data?.chart || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="referrals" fill="#7C3AED" />
              <Bar dataKey="visitors" fill="#A78BFA" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

    </div>
  );
}