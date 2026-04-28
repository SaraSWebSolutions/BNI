import { useState, useEffect } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import BackButton from "../components/BackButton";

export default function Referral() {
  const [data, setData] = useState({});
  const [teams, setTeams] = useState([]);
  const [teamId, setTeamId] = useState("");

  useEffect(() => {
    API.get("/team")
      .then(res => setTeams(res.data.data || []))
      .catch(() => setTeams([]));
  }, []);

  const submit = async () => {
    try {
      await API.post("/referral", {
        team: teamId,
        referrals: Number(data.referrals || 0),
        visitors: Number(data.visitors || 0),
        tyfcbValue: Number(data.tyfcbValue || 0),
        ask: data.ask || ""
      });

      alert("Submitted");

    } catch (err) {
      console.log(err);
      alert("Submit failed");
    }
  };

  return (
    <div className="p-4 pb-16 space-y-4">

      <BackButton title="Referral" />

      <input
        className="w-full p-3 border rounded-lg"
        placeholder="Referrals"
        onChange={(e) =>
          setData({ ...data, referrals: e.target.value })
        }
      />

      <input
        className="w-full p-3 border rounded-lg"
        placeholder="Visitors"
        onChange={(e) =>
          setData({ ...data, visitors: e.target.value })
        }
      />

      <input
        className="w-full p-3 border rounded-lg"
        placeholder="TYFCB"
        onChange={(e) =>
          setData({ ...data, tyfcbValue: e.target.value })
        }
      />

      <textarea
        className="w-full p-3 border rounded-lg"
        placeholder="Ask"
        onChange={(e) =>
          setData({ ...data, ask: e.target.value })
        }
      />

      <select
        className="w-full p-3 border rounded-lg"
        onChange={(e) => setTeamId(e.target.value)}
      >
        <option value="">Select Team</option>

        {Array.isArray(teams) &&
          teams.map((t) => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
      </select>

      <button
        className="w-full bg-purple-600 text-white p-3 rounded-lg"
        onClick={submit}
      >
        Submit
      </button>

      <Navbar />
    </div>
  );
}