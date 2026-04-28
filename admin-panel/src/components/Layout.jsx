import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* Page Content */}
      <div className="flex-1 pb-16">
        <Outlet />
      </div>

      {/* Global Navbar */}
      <Navbar />

    </div>
  );
}