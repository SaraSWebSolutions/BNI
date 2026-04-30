import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import BackButton from "../components/BackButton";

export default function TeamMembers() {
  const { id } = useParams();

  const [members, setMembers] = useState([]);
  const [editMember, setEditMember] = useState(null);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    mobile: "",
  });

  /* ================= FETCH ================= */
  const fetchMembers = async () => {
    try {
      setLoading(true);

      const res = await API.get(`/team/${id}/members`);
      setMembers(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log(err);
      setMembers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, [id]);

  /* ================= ADD MEMBER ================= */
  const addMember = async () => {
    if (!form.name || !form.mobile) {
      return alert("Enter name & mobile");
    }

    try {
      const userRes = await API.post("/team/member/create", {
        name: form.name,
        mobile: form.mobile,
      });

      await API.post("/team/add-member", {
        teamId: id,
        userId: userRes.data._id,
      });

      setForm({ name: "", mobile: "" });
      fetchMembers();

      alert("Member added");
    } catch (err) {
      alert(err.response?.data?.message || "Error adding member");
    }
  };

  /* ================= EDIT ================= */
  const openEdit = (m) => {
    setEditMember(m);

    setForm({
      name: m.user?.name || "",
      mobile: m.user?.mobile || "",
    });
  };

  const updateMember = async () => {
    try {
      await API.put(`/team/member/${editMember.user._id}`, {
        name: form.name,
        mobile: form.mobile,
      });

      setEditMember(null);
      fetchMembers();
    } catch (err) {
      alert("Update failed");
    }
  };

  /* ================= REMOVE ================= */
  const removeMember = async (userId) => {
    if (!window.confirm("Remove this member?")) return;

    try {
      await API.post("/team/member/remove-member", {
        teamId: id,
        userId,
      });

      fetchMembers();
    } catch (err) {
      alert("Remove failed");
    }
  };

  return (
    <div style={styles.page}>
      <BackButton title="Team Members" />

      {/* ADD MEMBER CARD */}
      <div style={styles.card}>
        <h3 style={styles.title}>Add Member</h3>

        <input
          style={styles.input}
          placeholder="Enter Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          style={styles.input}
          placeholder="Enter Mobile"
          value={form.mobile}
          onChange={(e) =>
            setForm({ ...form, mobile: e.target.value })
          }
        />

        <button style={styles.primaryBtn} onClick={addMember}>
          Add Member
        </button>
      </div>

      {/* LIST */}
      {loading ? (
        <p style={styles.center}>Loading members...</p>
      ) : members.length === 0 ? (
        <div style={styles.empty}>
          <h3>No members yet</h3>
          <p>Add your first member to this team</p>
        </div>
      ) : (
        members.map((m) => (
          <div key={m.user?._id} style={styles.memberCard}>
            <div>
              <p style={styles.name}>
                {m.user?.name || "Unknown"}
              </p>
              <p style={styles.mobile}>
                {m.user?.mobile || "-"}
              </p>
            </div>

            <div style={styles.btnRow}>
              <button
                style={styles.editBtn}
                onClick={() => openEdit(m)}
              >
                Edit
              </button>

              <button
                style={styles.removeBtn}
                onClick={() => removeMember(m.user._id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}

      {/* MODAL */}
      {editMember && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3 style={styles.title}>Edit Member</h3>

            <input
              style={styles.input}
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              style={styles.input}
              value={form.mobile}
              onChange={(e) =>
                setForm({ ...form, mobile: e.target.value })
              }
            />

            <div style={styles.modalBtns}>
              <button
                style={styles.cancelBtn}
                onClick={() => setEditMember(null)}
              >
                Cancel
              </button>

              <button
                style={styles.primaryBtn}
                onClick={updateMember}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f5f6fa",
    padding: 16,
  },

  card: {
    maxWidth: 600,
    margin: "15px auto",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 16,
  },

  title: {
    margin: 0,
    fontSize: 16,
    fontWeight: 700,
    color: "#2b1247",
  },

  input: {
    width: "100%",
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
    border: "1px solid #ddd",
  },

  primaryBtn: {
    width: "100%",
    marginTop: 10,
    padding: 10,
    background: "#2b1247",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },

  memberCard: {
    maxWidth: 600,
    margin: "10px auto",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 12,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  name: {
    fontWeight: 600,
  },

  mobile: {
    fontSize: 13,
    color: "#666",
  },

  btnRow: {
    display: "flex",
    gap: 6,
  },

  editBtn: {
    background: "#f3f4f6",
    border: "1px solid #ddd",
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer",
  },

  removeBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer",
  },

  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    width: 320,
    background: "#fff",
    borderRadius: 12,
    padding: 16,
  },

  modalBtns: {
    display: "flex",
    gap: 8,
    marginTop: 10,
  },

  cancelBtn: {
    flex: 1,
    padding: 10,
    background: "#e5e7eb",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },

  center: {
    textAlign: "center",
    marginTop: 40,
    color: "#666",
  },

  empty: {
    textAlign: "center",
    marginTop: 50,
    color: "#666",
  },
};