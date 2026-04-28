import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import { AuthProvider } from "./context/AuthContext";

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

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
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
              element={<ProtectedRoute><TeamList /></ProtectedRoute>}
            />

            <Route
              path="team/create"
              element={<ProtectedRoute><CreateTeam /></ProtectedRoute>}
            />

            <Route
              path="team/:id"
              element={<ProtectedRoute><TeamDetails /></ProtectedRoute>}
            />

            <Route
              path="team/edit/:id"
              element={<ProtectedRoute><EditTeam /></ProtectedRoute>}
            />

            {/* MEETING */}
            <Route
              path="meeting"
              element={<ProtectedRoute><MeetingList /></ProtectedRoute>}
            />

            <Route
              path="meeting/create"
              element={<ProtectedRoute><Meeting /></ProtectedRoute>}
            />

            <Route
              path="meeting/:id"
              element={<ProtectedRoute><MeetingDetails /></ProtectedRoute>}
            />

            <Route
              path="meeting/edit/:id"
              element={<ProtectedRoute><EditMeeting /></ProtectedRoute>}
            />

            {/* OTHER MODULES */}
            <Route
              path="referral"
              element={<ProtectedRoute><Referral /></ProtectedRoute>}
            />

            <Route
              path="reports"
              element={<ProtectedRoute><Reports /></ProtectedRoute>}
            />

            <Route
              path="admin"
              element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>}
            />

            <Route
              path="create-captain"
              element={<ProtectedRoute><CreateCaptain /></ProtectedRoute>}
            />

          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}