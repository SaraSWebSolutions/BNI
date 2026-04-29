import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

export default function TeamMembers() {
  const { id } = useParams();

  const [members, setMembers] = useState([]);
  const [editMember, setEditMember] = useState(null);

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    role: "MEMBER",
  });

  // 🔷 Fetch Members
  const fetchMembers = async () => {
    try {
      const res = await API.get(`/team/${id}/members`);
      setMembers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log(err);
      setMembers([]);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const addMember = async () => {
    try {
      const userRes = await API.post("/team/member/create", {
        name: form.name,
        mobile: form.mobile,
      });

      const userId = userRes.data._id;

      await API.post("/team/add-member", {
        teamId: id,
        userId,
      });

      alert("Member added");

      setForm({ name: "", mobile: "", role: "MEMBER" });

      fetchMembers();
    } catch (err) {
      console.log(err.response?.data);
      alert(err.response?.data?.message || "Error");
    }
  };

  const openEdit = (m) => {
    setEditMember(m);

    setForm({
      name: m.user?.name || "",
      mobile: m.user?.mobile || "",
      role: m.role || "MEMBER",
    });
  };

  const updateMember = async () => {
    try {
      await API.put(`/team/member/${editMember.user._id}`, {
        name: form.name,
        mobile: form.mobile,
      });

      alert("Updated");

      setEditMember(null);
      fetchMembers();
    } catch (err) {
      alert("Update failed");
    }
  };

  const removeMember = async (userId) => {
    try {
      await API.post("/team/member/remove-member", {
        teamId: id,
        userId,
      });

      alert("Member removed");
      fetchMembers();
    } catch (err) {
      alert("Remove failed");
    }
  };

  return (
    <div className="p-4 space-y-4">
      <BackButton title="Team Members" />

      {/* 🔥 ADD FORM */}
      <div className="bg-white p-4 rounded shadow space-y-2">
        <h3 className="font-semibold">Add Member</h3>

        <input
          placeholder="Enter Name"
          className="w-full border p-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Enter Mobile"
          className="w-full border p-2"
          value={form.mobile}
          onChange={(e) => setForm({ ...form, mobile: e.target.value })}
        />

        <button
          className="w-full bg-primary text-white p-2 rounded"
          onClick={addMember}
        >
          Add Member
        </button>
      </div>

      {/* 🔥 EDIT MODAL */}
      {editMember && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-4 rounded w-80 space-y-3">
            <h3 className="font-semibold">Edit Member</h3>

            <input
              className="w-full border p-2"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className="w-full border p-2"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            />

            <div className="flex gap-2">
              <button
                className="flex-1 bg-gray-300 p-2"
                onClick={() => setEditMember(null)}
              >
                Cancel
              </button>

              <button
                className="flex-1 bg-blue-500 text-white p-2"
                onClick={updateMember}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🔥 MEMBER LIST */}
      {members.map((m) => (
        <div
          key={m.user._id}
          className="bg-white p-3 flex justify-between items-center rounded shadow"
        >
          <div>
            <p className="font-semibold">{m.user?.name}</p>
            <p className="text-sm text-gray-500">{m.user?.mobile}</p>
          </div>

          <div className="flex gap-2">
            <button
              className="bg-yellow-500 text-white px-2 py-1 text-sm rounded"
              onClick={() => openEdit(m)}
            >
              Edit
            </button>

            <button
              className="bg-red-500 text-white px-2 py-1 text-sm rounded"
              onClick={() => removeMember(m.user._id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
