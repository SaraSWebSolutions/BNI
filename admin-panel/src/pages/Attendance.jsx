import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

export default function MeetingAttendance() {
  const { id } = useParams(); // meetingId

  const [members, setMembers] = useState([]);
  // const [selected, setSelected] = useState([]);
  const [selected, setSelected] = useState({});

  const fetchData = async () => {
    try {
      const meetingRes = await API.get(`/meeting/${id}`);

      const teamId = meetingRes.data.team._id;
      const teamRes = await API.get(`/team/${teamId}`);

      const captain = teamRes.data.captain;
      const membersList = teamRes.data.members || [];

      const all = [
        captain && {
          _id: captain._id,
          name: captain.name,
          mobile: captain.mobile,
        },
        ...membersList.map((m) => m.user),
      ].filter(Boolean);

      setMembers(all);

      const attendanceRes = await API.get(`/attendance/${id}`);

      const map = {};

      attendanceRes.data.forEach((a) => {
        const userId = typeof a.user === "object" ? a.user._id : a.user;
        map[userId] = a.status;
      });

      setSelected(map); 
    } catch (err) {
      console.log("ERROR:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const toggle = (userId) => {
    setSelected((prev) => ({
      ...prev,
      [userId]: prev[userId] === "PRESENT" ? "ABSENT" : "PRESENT",
    }));
  };

  const save = async () => {
    const meetingRes = await API.get(`/meeting/${id}`);

    const teamId = meetingRes.data?.team._id;

    await API.post("/attendance", {
      meetingId: id,
      teamId,
      attendees: selected,
    });
    console.log("Selected:", selected);

    alert("Attendance saved");
    fetchData(); 
  };

  return (
    <div className="p-4 space-y-4">
      <BackButton title="Mark Attendance" />

      {members.length === 0 ? (
        <p>No members found</p>
      ) : (
        members.map((m) => (
          <div
            key={m._id}
            className="bg-white p-3 rounded shadow flex items-center justify-between"
          >
            <div>
              <p className="font-semibold">{m.name || "No Name"}</p>
              <p className="text-sm text-gray-500">{m.mobile}</p>
            </div>

            {/* <input
              type="checkbox"
              checked={selected.includes(m._id.toString())}
              onChange={() => toggle(m._id)}
            /> */}
            <select
              value={selected[m._id] || "ABSENT"}
              onChange={(e) =>
                setSelected((prev) => ({
                  ...prev,
                  [m._id]: e.target.value,
                }))
              }
            >
              <option value="PRESENT">Present</option>
              <option value="ABSENT">Absent</option>
              <option value="LATE">Late</option>
            </select>
          </div>
        ))
      )}

      <button
        className="w-full bg-primary text-white p-3 rounded"
        onClick={save}
      >
        Save Attendance
      </button>
    </div>
  );
}
