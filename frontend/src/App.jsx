import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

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
import DispatcherMessagesPage from "./pages/App/[id]/Dispatcher/Messages/DispatcherMessagesPage"; // New Message Page
import DispatcherLogsPage from "./pages/App/[id]/Dispatcher/DispatcherLogsPage";
import IncidentsListPage from "./pages/App/[id]/Dispatcher/IncidentsListPage";
import IncidentManagementPage from "./pages/App/[id]/Dispatcher/IncidentManagementPage";
import AssignmentsListPage from "./pages/App/[id]/Dispatcher/AssignmentsListPage";
import IncidentAssignmentPage from "./pages/App/[id]/Dispatcher/IncidentAssignmentPage";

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
        {/* --- CITIZEN ROUTES --- */}
        <Route path="/reportemergency" element={<Report />} />
        <Route path="/reporttrack/:trackingId" element={<ReportTrack />} />
        {/* --- DISPATCHER ROUTES --- 
            Note: We use /app/:id/... so useParams() can grab the ID 
        */}
        <Route
          path="/app/:id/dispatcher/dashboard"
          element={<DispatcherDashboard />}
        />
        <Route path="/app/:id/dispatcher/map" element={<DispatcherLiveMap />} />
        <Route
          path="/app/:id/dispatcher/units"
          element={<DispatcherRespondersPage />}
        />
        <Route
          path="/app/:id/dispatcher/messages"
          element={<DispatcherMessagesPage />}
        />{" "}
        {/* THE NEW MESSAGE ROUTE */}
        <Route
          path="/app/:id/dispatcher/logs"
          element={<DispatcherLogsPage />}
        />
        <Route
          path="/app/:id/dispatcher/incidents"
          element={<IncidentsListPage />}
        />
        <Route
          path="/app/:id/dispatcher/incident/:incidentId"
          element={<IncidentManagementPage />}
        />
        <Route
          path="/app/:id/dispatcher/assignments"
          element={<AssignmentsListPage />}
        />
        <Route
          path="/app/:id/dispatcher/assignments/:incidentId"
          element={<IncidentAssignmentPage />}
        />
        {/* --- RESPONDER ROUTES --- */}
        <Route
          path="/app/:id/responder/dashboard"
          element={<ResponderDashboard />}
        />
        <Route
          path="/app/:id/responder/incidents"
          element={<ResponderIncidentsListPage />}
        />
        <Route
          path="/app/:id/responder/incident/:incidentId"
          element={<ResponderIncidentPage />}
        />
        <Route
          path="/app/:id/responder/profile"
          element={<ResponderProfilePage />}
        />
        <Route
          path="/app/:id/responder/history"
          element={<ResponderHistoryPage />}
        />
        {/* --- ADMIN ROUTES --- */}
        <Route path="/app/:id/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/app/:id/admin/users" element={<AdminUserManagement />} />
        <Route
          path="/app/:id/admin/vehicles"
          element={<AdminVehicleManagement />}
        />
        <Route
          path="/app/:id/admin/responders"
          element={<AdminResponderManagement />}
        />
        <Route
          path="/app/:id/admin/services"
          element={<AdminServiceManagement />}
        />
        <Route path="/app/:id/admin/logs" element={<AdminLogsPage />} />
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
