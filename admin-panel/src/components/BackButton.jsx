// import { useNavigate } from "react-router-dom";

// export default function BackButton({ title }) {
//   const navigate = useNavigate();

//   return (
//     <div className="flex items-center gap-3 mb-4">

//       <button
//         onClick={() => navigate(-1)}
//         className="bg-gray-200 p-2 rounded-full active:scale-95"
//       >
//         ←
//       </button>

//       {title && (
//         <h2 className="text-lg font-semibold text-primary">
//           {title}
//         </h2>
//       )}

//     </div>
//   );
// }

import { useNavigate } from "react-router-dom";

export default function BackButton({ title }) {
  const navigate = useNavigate();

  return (
    <div style={styles.wrapper}>
      <button
        onClick={() => navigate(-1)}
        style={styles.btn}
      >
        Back
      </button>

      {title && (
        <h2 style={styles.title}>{title}</h2>
      )}
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  wrapper: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
  },

  btn: {
    background: "#2b1247",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
    transition: "0.2s",
  },

  title: {
    fontSize: 18,
    fontWeight: 700,
    color: "#2b1247",
    margin: 0,
  },
};