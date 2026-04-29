import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

export default function MeetingList() {
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [page, setPage] = useState(1);
  const limit = 5;

  const [isFiltered, setIsFiltered] = useState(false);

  const navigate = useNavigate();

  const fetchMeetings = async () => {
    setLoading(true);
    try {
      const res = await API.get("/meeting", {
        params: { page, limit }
      });

      setMeetings(res.data?.data || []);
    } catch (err) {
      console.log("Fetch error:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!isFiltered) {
      fetchMeetings();
    }
  }, [page, isFiltered]);

  const filterMeetings = async () => {
    if (!startDate || !endDate) {
      alert("Select both dates");
      return;
    }

    try {
      const res = await API.get("/meeting/filter", {
        params: { startDate, endDate }
      });

      setMeetings(res.data || []);
      setIsFiltered(true);
    } catch (err) {
      console.log(err);
    }
  };

  const filterWeek = async () => {
    const start = new Date();
    const end = new Date();
    end.setDate(start.getDate() + 7);

    try {
      const res = await API.get("/meeting/filter", {
        params: {
          startDate: start.toISOString(),
          endDate: end.toISOString()
        }
      });

      setMeetings(res.data || []);
      setIsFiltered(true);
    } catch (err) {
      console.log(err);
    }
  };

  const resetFilter = () => {
    setIsFiltered(false);
    setStartDate("");
    setEndDate("");
    setPage(1);
    fetchMeetings();
  };

  const deleteMeeting = async (id) => {
    if (!window.confirm("Delete this meeting?")) return;

    try {
      await API.delete(`/meeting/${id}`);
      alert("Deleted successfully");

      if (isFiltered) {
        resetFilter();
      } else {
        fetchMeetings();
      }
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="p-4 space-y-4 pb-16">

      {/* Header */}
      <div className="flex items-center justify-between">
        <BackButton title="Meetings" />

        <button
          className="bg-primary text-white px-3 py-2 rounded-lg text-sm"
          onClick={() => navigate("/meeting/create")}
        >
          + Create
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-3 rounded-xl shadow space-y-2">

        <button
          className="w-full bg-primary text-white p-2 rounded-lg"
          onClick={filterWeek}
        >
          This Week
        </button>

        <input
          type="date"
          className="w-full p-2 border rounded-lg"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />

        <input
          type="date"
          className="w-full p-2 border rounded-lg"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />

        <button
          className="w-full bg-gray-800 text-white p-2 rounded-lg"
          onClick={filterMeetings}
        >
          Apply Filter
        </button>

        {isFiltered && (
          <button
            className="w-full bg-gray-300 text-black p-2 rounded-lg"
            onClick={resetFilter}
          >
            Reset Filter
          </button>
        )}
      </div>

      {/* Content */}
      {loading ? (
        <div className="text-center mt-10 text-gray-500">
          Loading meetings...
        </div>

      ) : meetings.length === 0 ? (

        <div className="flex flex-col items-center justify-center mt-10 text-center">
          <div className="text-5xl mb-2">📅</div>

          <p className="text-lg font-semibold text-gray-600">
            No meetings yet
          </p>

          <p className="text-sm text-gray-400 mt-1">
            Create your first meeting
          </p>
        </div>

      ) : (

        meetings.map((m) => (
          <div className="bg-white p-4 rounded-xl shadow space-y-2 border">

            <div className="flex justify-between items-center">
              <p className="text-primary font-semibold text-sm">
                {m.team?.name || "Unknown Team"}
              </p>

              <span className="text-xs text-gray-400">
                {new Date(m.date).toLocaleDateString()}
              </span>
            </div>

            <p className="text-gray-600 text-sm">⏰ {m.time}</p>
            <p className="text-gray-600 text-sm">📍 {m.location}</p>

            <div className="flex gap-2 mt-2">
              <button
                className="flex-1 bg-yellow-500 text-white p-2 rounded text-sm"
                onClick={() => navigate(`/meeting/edit/${m._id}`)}
              >
                Edit
              </button>
              <button
                className="flex-1 bg-blue-500 text-white p-2 rounded text-sm"
                onClick={() => navigate(`/meeting/${m._id}/attendance`)}
              >
                Attendance
              </button>

              <button
                className="flex-1 bg-red-500 text-white p-2 rounded text-sm"
                onClick={() => deleteMeeting(m._id)}
              >
                Delete
              </button>
            </div>

          </div>
        ))

      )}

      {/* Pagination */}
      {!isFiltered && (
        <div className="flex justify-between mt-4">
          <button
            className="bg-gray-200 px-3 py-1 rounded"
            disabled={page === 1}
            onClick={() => setPage(prev => prev - 1)}
          >
            Prev
          </button>

          <span>Page {page}</span>

          <button
            className="bg-gray-200 px-3 py-1 rounded"
            onClick={() => setPage(prev => prev + 1)}
          >
            Next
          </button>
        </div>
      )}

    </div>
  );
}