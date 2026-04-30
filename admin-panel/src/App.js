import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateTeam from "./pages/CreateTeam";
import TeamList from "./pages/TeamList";
import TeamDetails from "./pages/TeamDetails";
import EditTeam from "./pages/EditTeam";
import Meeting from "./pages/Meeting";
import MeetingList from "./pages/MeetingList";
import MeetingDetails from "./pages/MeetingDetails";
import EditMeeting from "./pages/EditMeeting";
import Referral from "./pages/Referral";
import ProtectedRoute from "./components/ProtectedRoute";
import Reports from "./pages/Reports";
import AdminDashboard from "./pages/AdminDashboard";
import CreateCaptain from "./pages/CreateCaptain";
import TeamMembers from "./pages/TeamMembers";
import Attendance from "./pages/Attendance";
import Profile from "./pages/Profile";

export default function App() {
  const user = JSON.parse(localStorage.getItem("user") || "null");
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 30000,
            style: {
              background: "#2b1247",
              color: "#fff",
              textAlign: "center",
            },
          }}
        />
        <Routes>
          {/* PUBLIC ROUTE */}
          <Route path="/login" element={<Login />} />

          {/* PROTECTED LAYOUT */}
          <Route path="/" element={<Layout />}>
            <Route
              index
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* TEAM */}
            <Route
              path="team"
              element={
                <ProtectedRoute>
                  <TeamList />
                </ProtectedRoute>
              }
            />

            <Route
              path="team/create"
              element={
                <ProtectedRoute roles={["ADMIN", "CAPTAIN"]}>
                  <CreateTeam />
                </ProtectedRoute>
              }
            />

            <Route
              path="team/:id"
              element={
                <ProtectedRoute roles={["ADMIN", "CAPTAIN"]}>
                  <TeamDetails />
                </ProtectedRoute>
              }
            />

            <Route
              path="team/edit/:id"
              element={
                <ProtectedRoute roles={["ADMIN", "CAPTAIN"]}>
                  <EditTeam />
                </ProtectedRoute>
              }
            />

            {/* MEETING */}
            <Route
              path="meeting"
              element={
                <ProtectedRoute>
                  <MeetingList />
                </ProtectedRoute>
              }
            />

            <Route
              path="meeting/create"
              element={
                <ProtectedRoute roles={["ADMIN", "CAPTAIN"]}>
                  <Meeting />
                </ProtectedRoute>
              }
            />

            <Route
              path="meeting/:id"
              element={
                <ProtectedRoute roles={["ADMIN", "CAPTAIN"]}>
                  <MeetingDetails />
                </ProtectedRoute>
              }
            />

            <Route
              path="meeting/edit/:id"
              element={
                <ProtectedRoute roles={["ADMIN", "CAPTAIN"]}>
                  <EditMeeting />
                </ProtectedRoute>
              }
            />

            {/* OTHER MODULES */}
            <Route
              path="referral"
              element={
                <ProtectedRoute>
                  <Referral />
                </ProtectedRoute>
              }
            />

            <Route
              path="reports"
              element={
                <ProtectedRoute>
                  <Reports />
                </ProtectedRoute>
              }
            />

            <Route
              path="admin"
              element={
                <ProtectedRoute roles={["ADMIN"]}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/captain-create"
              element={
                <ProtectedRoute roles={["ADMIN"]}>
                  <CreateCaptain />
                </ProtectedRoute>
              }
            />

            <Route
              path="/team/:id"
              element={
                <ProtectedRoute roles={["ADMIN", "CAPTAIN"]}>
                  <TeamDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/team/:id/members"
              element={
                <ProtectedRoute roles={["ADMIN", "CAPTAIN"]}>
                  <TeamMembers />
                </ProtectedRoute>
              }
            />

            <Route
              path="/meeting/:id/attendance"
              element={
                <ProtectedRoute roles={["ADMIN", "CAPTAIN"]}>
                  <Attendance />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
