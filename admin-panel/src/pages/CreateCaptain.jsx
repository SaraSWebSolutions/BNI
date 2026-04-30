// import React, { useState, useEffect } from "react";
// import API from "../api/axios";
// import BackButton from "../components/BackButton";
// import { useAuth } from "../context/AuthContext";

// export default function CreateCaptain() {
//   const { user } = useAuth();

//   const [name, setName] = useState("");
//   const [mobile, setMobile] = useState("");
//   const [email, setEmail] = useState("");

//   const [loading, setLoading] = useState(false);

//   const [captains, setCaptains] = useState([]);
//   const [loadingList, setLoadingList] = useState(true);

//   const [editCaptain, setEditCaptain] = useState(null);

//   const [form, setForm] = useState({
//     name: "",
//     mobile: "",
//     email: "",
//   });

//   const [page, setPage] = useState(1);
//   const limit = 5;

//   /* ================= CREATE ================= */
//   const save = async () => {
//     if (!name || !mobile) {
//       alert("Name and Mobile are required");
//       return;
//     }

//     setLoading(true);
//     try {
//       await API.post("/team/captain-create", {
//         name,
//         mobile,
//         email: email || null,
//       });

//       setName("");
//       setMobile("");
//       setEmail("");

//       await fetchCaptains();

//       alert("Captain created successfully");
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to create captain");
//     } finally {
//       setLoading(false);
//     }
//   };

//   /* ================= FETCH ================= */
//   const fetchCaptains = async () => {
//     try {
//       setLoadingList(true);

//       const res = await API.get("/team/captains",{
//         params: {
//           page,
//           limit,
//         },
//       });

//       setCaptains(Array.isArray(res.data) ? res.data : res.data.captains || []);
//     } catch (err) {
//       console.log("FETCH ERROR:", err.response?.status);

//       if (err.response?.status === 403) {
//         setCaptains(null);
//       } else {
//         setCaptains([]);
//       }
//     } finally {
//       setLoadingList(false);
//     }
//   };

//   useEffect(() => {
//     fetchCaptains();
//   }, [page]);

//   /* ================= EDIT ================= */
//   const openEdit = (c) => {
//     setEditCaptain(c);

//     setForm({
//       name: c.name || "",
//       mobile: c.mobile || "",
//       email: c.email || "",
//     });
//   };

//   const updateCaptain = async () => {
//     try {
//       await API.put(`/team/captain/${editCaptain._id}`, form);

//       setEditCaptain(null);
//       fetchCaptains();

//       alert("Captain updated successfully");
//     } catch (err) {
//       alert("Update failed");
//     }
//   };

//   /* ================= DELETE ================= */
//   const deleteCaptain = async (id) => {
//     if (!window.confirm("Remove this captain?")) return;

//     try {
//       await API.delete(`/team/captain/${id}`);

//       fetchCaptains();
//       alert("Captain deleted successfully");
//     } catch (err) {
//       alert("Delete failed");
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <BackButton title="Create Captain" />

//       {/* ================= FORM ================= */}
//       <div style={styles.card}>
//         <h2 style={styles.title}>New Captain</h2>
//         <p style={styles.subText}>Add captain details for your team</p>

//         <input
//           style={styles.input}
//           placeholder="Full Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />

//         <input
//           style={styles.input}
//           placeholder="Mobile Number"
//           value={mobile}
//           onChange={(e) => setMobile(e.target.value)}
//         />

//         <input
//           style={styles.input}
//           placeholder="Email Address (Optional)"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <button
//           style={loading ? styles.disabledBtn : styles.button}
//           onClick={save}
//           disabled={loading}
//         >
//           {loading ? "Creating..." : "Create Captain"}
//         </button>
//       </div>

//       {/* ================= CAPTAIN LIST ================= */}
//       {captains === null ? (
//         <div style={styles.empty}>
//           <h3>Access Denied</h3>
//           <p>You are not allowed to view captains</p>
//         </div>
//       ) : loadingList ? (
//         <p style={styles.center}>Loading captains...</p>
//       ) : captains.length === 0 ? (
//         <div style={styles.empty}>
//           <h3>No captains yet</h3>
//           <p>Create your first captain</p>
//         </div>
//       ) : (
//         captains.map((c) => (
//           <div key={c._id} style={styles.memberCard}>
//             <div>
//               <p style={styles.name}>{c.name}</p>
//               <p style={styles.mobile}>{c.mobile}</p>
//               {c.email && <p style={styles.mobile}>{c.email}</p>}
//             </div>

//             {user?.role === "ADMIN" && (
//               <div style={styles.btnRow}>
//                 <button style={styles.editBtn} onClick={() => openEdit(c)}>
//                   Edit
//                 </button>

//                 <button
//                   style={styles.removeBtn}
//                   onClick={() => deleteCaptain(c._id)}
//                 >
//                   Remove
//                 </button>
//               </div>
//             )}
//           </div>
//         ))
//       )}

//       {/* ================= EDIT MODAL ================= */}
//       {editCaptain && (
//         <div style={styles.modalOverlay}>
//           <div style={styles.modal}>
//             <h3 style={styles.title}>Edit Captain</h3>

//             <input
//               style={styles.input}
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//             />

//             <input
//               style={styles.input}
//               value={form.mobile}
//               onChange={(e) => setForm({ ...form, mobile: e.target.value })}
//             />

//             <input
//               style={styles.input}
//               value={form.email}
//               onChange={(e) => setForm({ ...form, email: e.target.value })}
//             />

//             <div style={styles.modalBtns}>
//               <button
//                 style={styles.cancelBtn}
//                 onClick={() => setEditCaptain(null)}
//               >
//                 Cancel
//               </button>

//               <button style={styles.button} onClick={updateCaptain}>
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* PAGINATION */}
//       <div style={styles.pagination}>
//         <button
//           style={styles.pageBtn}
//           disabled={page === 1}
//           onClick={() => setPage((p) => p - 1)}
//         >
//           Prev
//         </button>

//         <span style={styles.pageText}>Page {page}</span>

//         <button style={styles.pageBtn} onClick={() => setPage((p) => p + 1)}>
//           Next
//         </button>
//       </div>
//     </div>
//   );
// }

// /* ================= STYLES ================= */
// const styles = {
//   page: {
//     minHeight: "100vh",
//     background: "#f5f6fa",
//     padding: 16,
//   },

//   card: {
//     maxWidth: 600,
//     margin: "20px auto",
//     background: "#fff",
//     border: "1px solid #e5e7eb",
//     borderRadius: 12,
//     padding: 18,
//     boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
//   },

//   title: {
//     margin: 0,
//     fontSize: 18,
//     fontWeight: 700,
//     color: "#2b1247",
//   },

//   subText: {
//     marginTop: 4,
//     marginBottom: 16,
//     fontSize: 13,
//     color: "#6b7280",
//   },

//   input: {
//     width: "100%",
//     padding: 10,
//     marginBottom: 12,
//     borderRadius: 8,
//     border: "1px solid #e5e7eb",
//   },

//   button: {
//     width: "100%",
//     padding: 12,
//     background: "#2b1247",
//     color: "#fff",
//     border: "none",
//     borderRadius: 8,
//     cursor: "pointer",
//   },

//   disabledBtn: {
//     width: "100%",
//     padding: 12,
//     background: "#9ca3af",
//     color: "#fff",
//     border: "none",
//     borderRadius: 8,
//   },

//   memberCard: {
//     maxWidth: 600,
//     margin: "10px auto",
//     background: "#fff",
//     border: "1px solid #e5e7eb",
//     borderRadius: 12,
//     padding: 12,
//     display: "flex",
//     justifyContent: "space-between",
//   },

//   name: {
//     fontWeight: 600,
//   },

//   mobile: {
//     fontSize: 13,
//     color: "#666",
//   },

//   btnRow: {
//     display: "flex",
//     gap: 6,
//   },

//   editBtn: {
//     background: "#f3f4f6",
//     border: "1px solid #ddd",
//     padding: "6px 10px",
//     borderRadius: 6,
//   },

//   removeBtn: {
//     background: "#ef4444",
//     color: "#fff",
//     border: "none",
//     padding: "6px 10px",
//     borderRadius: 6,
//   },

//   modalOverlay: {
//     position: "fixed",
//     inset: 0,
//     background: "rgba(0,0,0,0.4)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   modal: {
//     width: 320,
//     background: "#fff",
//     borderRadius: 12,
//     padding: 16,
//   },

//   modalBtns: {
//     display: "flex",
//     gap: 8,
//     marginTop: 10,
//   },

//   cancelBtn: {
//     flex: 1,
//     padding: 10,
//     background: "#e5e7eb",
//     border: "none",
//     borderRadius: 8,
//   },

//   center: {
//     textAlign: "center",
//     marginTop: 40,
//   },

//   empty: {
//     textAlign: "center",
//     marginTop: 50,
//   },
//   pagination: {
//     display: "flex",
//     justifyContent: "space-between",
//     marginTop: 20,
//     alignItems: "center",
//     maxWidth: 600,
//     marginLeft: "auto",
//     marginRight: "auto",
//   },

//   pageBtn: {
//     padding: "8px 12px",
//     borderRadius: 6,
//     border: "1px solid #ddd",
//     background: "#fff",
//     cursor: "pointer",
//   },

//   pageText: {
//     fontSize: 14,
//     color: "#555",
//   },
// };

import React, { useState, useEffect } from "react";
import API from "../api/axios";
import BackButton from "../components/BackButton";
import { useAuth } from "../context/AuthContext";

export default function CreateCaptain() {
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);

  const [captains, setCaptains] = useState([]);
  const [loadingList, setLoadingList] = useState(true);

  const [editCaptain, setEditCaptain] = useState(null);

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
  });

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1); // ✅ NEW
  const limit = 5;

  /* ================= CREATE ================= */
  const save = async () => {
    if (!name || !mobile) {
      alert("Name and Mobile are required");
      return;
    }

    setLoading(true);
    try {
      await API.post("/team/captain-create", {
        name,
        mobile,
        email: email || null,
      });

      setName("");
      setMobile("");
      setEmail("");

      setPage(1); // ✅ go back to first page
      await fetchCaptains();

      alert("Captain created successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create captain");
    } finally {
      setLoading(false);
    }
  };

  /* ================= FETCH ================= */
  const fetchCaptains = async () => {
    try {
      setLoadingList(true);

      const res = await API.get("/team/captains", {
        params: {
          page,
          limit,
        },
      });
      console.log("API:", res.data);

      setCaptains(res.data?.captains || []);
      setTotalPages(res.data?.totalPages || 1);
    } catch (err) {
      console.log(err);
      setCaptains([]);
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchCaptains();
  }, [page]);

  /* ================= EDIT ================= */
  const openEdit = (c) => {
    setEditCaptain(c);

    setForm({
      name: c.name || "",
      mobile: c.mobile || "",
      email: c.email || "",
    });
  };

  const updateCaptain = async () => {
    try {
      await API.put(`/team/captain/${editCaptain._id}`, form);

      setEditCaptain(null);
      fetchCaptains();

      alert("Captain updated successfully");
    } catch (err) {
      alert("Update failed");
    }
  };

  /* ================= DELETE ================= */
  const deleteCaptain = async (id) => {
    if (!window.confirm("Remove this captain?")) return;

    try {
      await API.delete(`/team/captain/${id}`);

      // if last item deleted → go previous page
      if (captains.length === 1 && page > 1) {
        setPage((p) => p - 1);
      } else {
        fetchCaptains();
      }

      alert("Captain deleted successfully");
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div style={styles.page}>
      <BackButton title="Create Captain" />

      {/* ================= FORM ================= */}
      <div style={styles.card}>
        <h2 style={styles.title}>New Captain</h2>
        <p style={styles.subText}>Add captain details for your team</p>

        <input
          style={styles.input}
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Email Address (Optional)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          style={loading ? styles.disabledBtn : styles.button}
          onClick={save}
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Captain"}
        </button>
      </div>

      {/* ================= LIST ================= */}
      {captains === null ? (
        <div style={styles.empty}>
          <h3>Access Denied</h3>
        </div>
      ) : loadingList ? (
        <p style={styles.center}>Loading captains...</p>
      ) : captains.length === 0 ? (
        <div style={styles.empty}>
          <h3>No captains yet</h3>
        </div>
      ) : (
        captains.map((c) => (
          <div key={c._id} style={styles.memberCard}>
            <div>
              <p style={styles.name}>{c.name}</p>
              <p style={styles.mobile}>{c.mobile}</p>
              {c.email && <p style={styles.mobile}>{c.email}</p>}
            </div>

            {user?.role === "ADMIN" && (
              <div style={styles.btnRow}>
                <button style={styles.editBtn} onClick={() => openEdit(c)}>
                  Edit
                </button>

                <button
                  style={styles.removeBtn}
                  onClick={() => deleteCaptain(c._id)}
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        ))
      )}

      {/* ================= EDIT MODAL ================= */}
      {editCaptain && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3 style={styles.title}>Edit Captain</h3>

            <input
              style={styles.input}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              style={styles.input}
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            />

            <input
              style={styles.input}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <div style={styles.modalBtns}>
              <button
                style={styles.cancelBtn}
                onClick={() => setEditCaptain(null)}
              >
                Cancel
              </button>

              <button style={styles.button} onClick={updateCaptain}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= PAGINATION ================= */}
      <div style={styles.pagination}>
        <button
          style={styles.pageBtn}
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
        >
          Prev
        </button>

        <span style={styles.pageText}>
          Page {page} of {totalPages}
        </span>

        <button
          style={styles.pageBtn}
          disabled={page === totalPages} // ✅ FIX
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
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
    margin: "20px auto",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 18,
  },

  title: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    color: "#2b1247",
  },

  subText: {
    marginTop: 4,
    marginBottom: 16,
    fontSize: 13,
    color: "#6b7280",
  },

  input: {
    width: "100%",
    padding: 10,
    marginBottom: 12,
    borderRadius: 8,
    border: "1px solid #e5e7eb",
  },

  button: {
    width: "100%",
    padding: 12,
    background: "#2b1247",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
  },

  disabledBtn: {
    width: "100%",
    padding: 12,
    background: "#9ca3af",
    color: "#fff",
    border: "none",
    borderRadius: 8,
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
  },

  name: { fontWeight: 600 },
  mobile: { fontSize: 13, color: "#666" },

  btnRow: { display: "flex", gap: 6 },

  editBtn: {
    background: "#f3f4f6",
    border: "1px solid #ddd",
    padding: "6px 10px",
    borderRadius: 6,
  },

  removeBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: 6,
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

  modalBtns: { display: "flex", gap: 8, marginTop: 10 },

  cancelBtn: {
    flex: 1,
    padding: 10,
    background: "#e5e7eb",
    border: "none",
    borderRadius: 8,
  },

  center: { textAlign: "center", marginTop: 40 },

  empty: { textAlign: "center", marginTop: 50 },

  pagination: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 20,
    alignItems: "center",
    maxWidth: 600,
    marginLeft: "auto",
    marginRight: "auto",
  },

  pageBtn: {
    padding: "8px 12px",
    borderRadius: 6,
    border: "1px solid #ddd",
    background: "#fff",
    cursor: "pointer",
  },

  pageText: {
    fontSize: 14,
    color: "#555",
  },
};
