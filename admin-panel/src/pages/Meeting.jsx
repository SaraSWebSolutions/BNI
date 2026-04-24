import { useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";

export default function Meeting() {
  const [date, setDate] = useState("");
  const [meetings, setMeetings] = useState([]);

  const save = async () => {
    await API.post("/meeting", { date });
    alert("Saved");
  };

  const filterWeek = async () => {
    const start = new Date();
    const end = new Date();
    end.setDate(start.getDate() + 7);

    const res = await API.get(`/meeting/filter?startDate=${start}&endDate=${end}`);
    setMeetings(res.data);
  };

  return (
    <div className="p-4 pb-16 space-y-4">

      <input type="date" className="w-full p-3 border rounded-lg"
        onChange={(e) => setDate(e.target.value)} />

      <button className="w-full bg-green-600 text-white p-3 rounded-lg" onClick={save}>
        Save Meeting
      </button>

      <button className="w-full bg-gray-800 text-white p-3 rounded-lg" onClick={filterWeek}>
        Filter This Week
      </button>

      {meetings.map((m, i) => (
        <div key={i} className="bg-white p-3 rounded-lg shadow">
          {new Date(m.date).toDateString()}
        </div>
      ))}

      <Navbar />
    </div>
  );
}