import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateTeam from "./pages/CreateTeam";
import Meeting from "./pages/Meeting";
import Referral from "./pages/Referral";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          <Route path="/login" element={<Login />} />

          <Route path="/" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />

          <Route path="/team" element={
            <ProtectedRoute><CreateTeam /></ProtectedRoute>
          } />

          <Route path="/meeting" element={
            <ProtectedRoute><Meeting /></ProtectedRoute>
          } />

          <Route path="/referral" element={
            <ProtectedRoute><Referral /></ProtectedRoute>
          } />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}