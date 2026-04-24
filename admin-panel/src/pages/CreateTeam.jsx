import { useState } from "react";
import API from "../api/api";
import Navbar from "../components/Navbar";

export default function CreateTeam() {
  const [name, setName] = useState("");

  const save = async () => {
    await API.post("/team", { name });
    alert("Team Created");
  };

  return (
    <div className="p-4 pb-16 space-y-4">
      <input
        className="w-full p-3 border rounded-lg"
        placeholder="Team Name"
        onChange={(e) => setName(e.target.value)}
      />

      <button className="w-full bg-blue-600 text-white p-3 rounded-lg" onClick={save}>
        Save
      </button>

      <Navbar />
    </div>
  );
}