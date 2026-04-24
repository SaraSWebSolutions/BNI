import Navbar from "../components/Navbar";

export default function Dashboard() {
  return (
    <div className="p-4 pb-16 space-y-4">
      <div className="bg-white p-4 rounded-xl shadow">Create Team</div>
      <div className="bg-white p-4 rounded-xl shadow">Meeting</div>
      <div className="bg-white p-4 rounded-xl shadow">Referral</div>

      <Navbar />
    </div>
  );
}