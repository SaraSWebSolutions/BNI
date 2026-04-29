// export default function MemberTeamView({ team }) {
//     return (
//       <div className="p-4">
  
//         <h2 className="font-bold text-xl">{team.name}</h2>
  
//         <p>👑 Captain: {team.captain?.name}</p>
  
//         <h3 className="mt-3 font-semibold">Members</h3>
  
//         {team.members?.map(m => (
//           <div key={m.user._id}>
//             {m.user.name}
//           </div>
//         ))}
  
//       </div>
//     );
//   }

export default function MemberTeamView({ team }) {
  return (
    <div style={styles.page}>
      {/* TEAM CARD */}
      <div style={styles.card}>
        <h2 style={styles.title}>{team.name}</h2>

        {/* CAPTAIN */}
        <div style={styles.section}>
          <span style={styles.label}>👑 Captain</span>
          <p style={styles.value}>{team.captain?.name || "Not Assigned"}</p>
        </div>

        {/* MEMBERS */}
        <div style={styles.section}>
          <span style={styles.label}>👥 Members</span>

          {team.members?.length > 0 ? (
            <div style={styles.memberList}>
              {team.members.map((m) => (
                <div key={m.user._id} style={styles.memberCard}>
                  {m.user.name}
                </div>
              ))}
            </div>
          ) : (
            <p style={styles.empty}>No members added</p>
          )}
        </div>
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
    display: "flex",
    justifyContent: "center",
  },

  card: {
    width: "100%",
    maxWidth: 520,
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    padding: 18,
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  title: {
    margin: 0,
    fontSize: 20,
    color: "#2b1247",
    fontWeight: 700,
  },

  section: {
    marginTop: 16,
  },

  label: {
    fontSize: 13,
    color: "#666",
    fontWeight: 500,
  },

  value: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: 600,
    color: "#111",
  },

  memberList: {
    marginTop: 10,
    display: "flex",
    flexDirection: "column",
    gap: 8,
  },

  memberCard: {
    padding: 10,
    borderRadius: 8,
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    fontSize: 14,
    color: "#111",
  },

  empty: {
    marginTop: 8,
    fontSize: 13,
    color: "#999",
  },
};