// import Navbar from "../components/Navbar";
// import { Outlet } from "react-router-dom";

// export default function Layout() {
//   return (
//     <div className="min-h-screen flex flex-col">

//       {/* Page Content */}
//       <div className="flex-1 pb-16">
//         <Outlet />
//       </div>

//       {/* Global Navbar */}
//       <Navbar />

//     </div>
//   );
// }

import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div style={styles.app}>
      {/* MAIN CONTENT AREA */}
      <div style={styles.content}>
        <Outlet />
      </div>

      {/* GLOBAL NAVBAR */}
      <Navbar />
    </div>
  );
}

/* ================= STYLES ================= */
const styles = {
  app: {
    minHeight: "100vh",
    background: "#f5f6fa",
    display: "flex",
    flexDirection: "column",
  },

  content: {
    flex: 1,
    paddingBottom: 70, // space for navbar
    maxWidth: 1100,
    width: "100%",
    margin: "0 auto",
    paddingLeft: 16,
    paddingRight: 16,
  },
};