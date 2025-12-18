import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// --- SECURITY IMPORT ---
import ProtectedRoute from "./components/ProtectedRoute";

// --- PUBLIC IMPORTS ---
import HomePage from "./pages/HomePage/HomePage";
import Operation from "./pages/HomePage/Operation";
import LiveMap from "./pages/HomePage/LiveMap";
import LoginPage from "./pages/HomePage/LoginPage";

// --- CITIZEN IMPORTS ---
import Report from "./pages/App/Citizen/EmergencyReportPage";
import ReportTrack from "./pages/App/Citizen/EmergencyTrackingPage";

// --- DISPATCHER IMPORTS ---
import DispatcherDashboard from "./pages/App/[id]/Dispatcher/DispatcherDashboard";
import DispatcherLiveMap from "./pages/App/[id]/Dispatcher/DispatcherLiveMap";
import DispatcherRespondersPage from "./pages/App/[id]/Dispatcher/DispatcherRespondersPage";
import DispatcherMessagesPage from "./pages/App/[id]/Dispatcher/Messages/DispatcherMessagesPage";
import DispatcherLogsPage from "./pages/App/[id]/Dispatcher/DispatcherLogsPage";
import IncidentsListPage from "./pages/App/[id]/Dispatcher/IncidentsListPage";
import IncidentManagementPage from "./pages/App/[id]/Dispatcher/IncidentManagementPage";

// --- RESPONDER IMPORTS ---
import ResponderDashboard from "./pages/App/[id]/Responder/ResponderDashboard";
import ResponderIncidentsListPage from "./pages/App/[id]/Responder/ResponderIncidentsListPage";
import ResponderIncidentPage from "./pages/App/[id]/Responder/ResponderIncidentPage";
import ResponderProfilePage from "./pages/App/[id]/Responder/ResponderProfilePage";
import ResponderHistoryPage from "./pages/App/[id]/Responder/ResponderHistoryPage";

// --- ADMIN IMPORTS ---
import AdminDashboard from "./pages/App/[id]/Admin/AdminDashboard";
import AdminUserManagement from "./pages/App/[id]/Admin/AdminUserManagement";
import AdminVehicleManagement from "./pages/App/[id]/Admin/AdminVehicleManagement";
import AdminResponderManagement from "./pages/App/[id]/Admin/AdminResponderManagement";
import AdminServiceManagement from "./pages/App/[id]/Admin/AdminServiceManagement";
import AdminLogsPage from "./pages/App/[id]/Admin/AdminLogsPage";

function App() {
  return (
    <Router>
      <Routes>
        {/* --- PUBLIC ROUTES --- */}
        <Route path="/" element={<HomePage />} />
        <Route path="/operations" element={<Operation />} />
        <Route path="/live-map" element={<LiveMap />} />
        <Route path="/login" element={<LoginPage />} />

        {/* --- CITIZEN ROUTES (Usually Public or lightly protected) --- */}
        <Route path="/reportemergency" element={<Report />} />
        <Route path="/reporttrack/:trackingId" element={<ReportTrack />} />

        {/* --- DISPATCHER ROUTES (Only 'Dispatcher' can access) --- */}
        <Route
          path="/app/:id/dispatcher/*"
          element={
            <ProtectedRoute allowedRoles={["Dispatcher"]}>
              <Routes>
                <Route path="dashboard" element={<DispatcherDashboard />} />
                <Route path="map" element={<DispatcherLiveMap />} />
                <Route path="units" element={<DispatcherRespondersPage />} />
                <Route path="messages" element={<DispatcherMessagesPage />} />
                <Route path="logs" element={<DispatcherLogsPage />} />
                <Route path="incidents" element={<IncidentsListPage />} />
                <Route
                  path="incident/:incidentId"
                  element={<IncidentManagementPage />}
                />
              </Routes>
            </ProtectedRoute>
          }
        />

        {/* --- RESPONDER ROUTES (Only 'Responder' can access) --- */}
        <Route
          path="/app/:id/responder/*"
          element={
            <ProtectedRoute allowedRoles={["Responder"]}>
              <Routes>
                <Route path="dashboard" element={<ResponderDashboard />} />
                <Route
                  path="incidents"
                  element={<ResponderIncidentsListPage />}
                />
                <Route
                  path="incident/:incidentId"
                  element={<ResponderIncidentPage />}
                />
                <Route path="profile" element={<ResponderProfilePage />} />
                <Route path="history" element={<ResponderHistoryPage />} />
              </Routes>
            </ProtectedRoute>
          }
        />

        {/* --- ADMIN ROUTES (Only 'Admin' can access) --- */}
        <Route
          path="/app/:id/admin/*"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <Routes>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="users" element={<AdminUserManagement />} />
                <Route path="vehicles" element={<AdminVehicleManagement />} />
                <Route
                  path="responders"
                  element={<AdminResponderManagement />}
                />
                <Route path="services" element={<AdminServiceManagement />} />
                <Route path="logs" element={<AdminLogsPage />} />
              </Routes>
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
