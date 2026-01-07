import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";

import HomePage from "./pages/HomePage/HomePage";
import LoginPage from "./pages/HomePage/LoginPage";

import Report from "./pages/App/Citizen/EmergencyReportPage";
import ReportTrack from "./pages/App/Citizen/EmergencyTrackingPage";

import DispatcherDashboard from "./pages/App/[id]/Dispatcher/DispatcherDashboard";
import DispatcherLiveMap from "./pages/App/[id]/Dispatcher/DispatcherLiveMap";
import DispatcherRespondersPage from "./pages/App/[id]/Dispatcher/DispatcherRespondersPage";
import DispatcherMessagesPage from "./pages/App/[id]/Dispatcher/Messages/DispatcherMessagesPage";
import DispatcherLogsPage from "./pages/App/[id]/Dispatcher/DispatcherLogsPage";
import IncidentsListPage from "./pages/App/[id]/Dispatcher/IncidentsListPage";
import IncidentManagementPage from "./pages/App/[id]/Dispatcher/IncidentManagementPage";

import ResponderDashboard from "./pages/App/[id]/Responder/ResponderDashboard";
import ResponderIncidentsListPage from "./pages/App/[id]/Responder/ResponderIncidentsListPage";
import ResponderIncidentPage from "./pages/App/[id]/Responder/ResponderIncidentPage";
import ResponderProfilePage from "./pages/App/[id]/Responder/ResponderProfilePage";
import ResponderHistoryPage from "./pages/App/[id]/Responder/ResponderHistoryPage";
import ResponderMessagesPage from "./pages/App/[id]/Responder/Messages/ResponderMessagesPage";

import AdminDashboard from "./pages/App/[id]/Admin/AdminDashboard";
import AdminUserResponderManagement from "./pages/App/[id]/Admin/AdminUserResponderManagement";
import AdminVehicleManagement from "./pages/App/[id]/Admin/AdminVehicleManagement";
import AdminServiceManagement from "./pages/App/[id]/Admin/AdminServiceManagement";
import AdminLogsPage from "./pages/App/[id]/Admin/AdminLogsPage";
import AdminLiveMap from "./pages/App/[id]/Admin/AdminLiveMap";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/reportemergency" element={<Report />} />
        <Route path="/reporttrack" element={<ReportTrack />} />
        <Route path="/reporttrack/:trackingId" element={<ReportTrack />} />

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
                  path="incidents/:incidentId"
                  element={<IncidentManagementPage />}
                />
              </Routes>
            </ProtectedRoute>
          }
        />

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
                <Route path="messages" element={<ResponderMessagesPage />} />
                <Route path="profile" element={<ResponderProfilePage />} />
                <Route path="history" element={<ResponderHistoryPage />} />
              </Routes>
            </ProtectedRoute>
          }
        />

        <Route
          path="/app/:id/admin/*"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <Routes>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route
                  path="management"
                  element={<AdminUserResponderManagement />}
                />
                <Route path="vehicles" element={<AdminVehicleManagement />} />
                <Route path="services" element={<AdminServiceManagement />} />
                <Route path="logs" element={<AdminLogsPage />} />
                <Route path="map" element={<AdminLiveMap />} />
              </Routes>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
