import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import FounderDashboard from './dashboard/FounderDashboard';
import CoFounderDashboard from './dashboard/CoFounderDashboard';
import SecretaryDashboard from './dashboard/SecretaryDashboard';
import BackendLeadDashboard from './dashboard/BackendLeadDashboard';
import FrontendLeadDashboard from './dashboard/FrontendLeadDashboard';
import BackendDevDashboard from './dashboard/BackendDevDashboard';
import GuestDashboard from './dashboard/GuestDashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Role Dashboards */}
        <Route path="/dashboard/founder" element={<FounderDashboard />} />
        <Route path="/dashboard/co-founder" element={<CoFounderDashboard />} />
        <Route path="/dashboard/secretary" element={<SecretaryDashboard />} />
        <Route path="/dashboard/backend-lead" element={<BackendLeadDashboard />} />
        <Route path="/dashboard/frontend-lead" element={<FrontendLeadDashboard />} />
        <Route path="/dashboard/backend-dev" element={<BackendDevDashboard />} />
        <Route path="/dashboard/guest" element={<GuestDashboard />} />

        {/* Default redirect for legacy or missing dashboard routes */}
        <Route path="/dashboard/*" element={<Navigate to="/dashboard/guest" replace />} />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
