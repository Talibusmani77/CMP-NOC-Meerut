import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import AuthForm from './pages/form';
import NOCPortal from './pages/NOCportal';
import MunicipalDashboard from './Municipal/MunicipalDashboard';
import Applications from './Municipal/Applications';
import CityOverview from './Municipal/CityOverview';
import PendencyTracking from './Municipal/PendencyTracking';
import ReportsAnalytics from './Municipal/ReportsAnalytics';
import Penalties from './Municipal/Penalties';
import ApplicantDashboard from './Applicant/ApplicantDashboard';
import ApplicantApplications from './Applicant/Applications';
import NewApplication from './Applicant/NewApplication';
import MyApplications from './Applicant/MyApplications';
import WorkCompletionLayout from './Applicant/WorkCompletion/WorkCompletionLayout';
import ReportTab from './Applicant/WorkCompletion/ReportTab';
import InspectionTab from './Applicant/WorkCompletion/InspectionTab';
import VerificationTab from './Applicant/WorkCompletion/VerificationTab';
import CertificateTab from './Applicant/WorkCompletion/CertificateTab';


import ZoneDashboard from './ZoneOfficer/Dashboard';
import ZoneApplications from './ZoneOfficer/Applications';
import ZoneOverview from './ZoneOfficer/ZoneOverview';
import ZonePendency from './ZoneOfficer/PendencyTracking';
import ZoneReports from './ZoneOfficer/ReportsAnalytics';
import ZonePenalties from './ZoneOfficer/Penalties';
function App() {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthForm setUser={setUser} />} />
        <Route
          path="/municipal-dashboard"
          element={
            user?.role === 'Municipal Commissioner' ? (
              <MunicipalDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/applications"
          element={
            user?.role === 'Municipal Commissioner' ? (
              <Applications user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/city-overview"
          element={
            user?.role === 'Municipal Commissioner' ? (
              <CityOverview user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/pendency-tracking"
          element={
            user?.role === 'Municipal Commissioner' ? (
              <PendencyTracking user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/reports-analytics"
          element={
            user?.role === 'Municipal Commissioner' ? (
              <ReportsAnalytics user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/penalties"
          element={
            user?.role === 'Municipal Commissioner' ? (
              <Penalties user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/applicant-dashboard"
          element={
            user?.role === 'Applicant / Utility Agency' ? (
              <ApplicantDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/applicant-applications"
          element={
            user?.role === 'Applicant / Utility Agency' ? (
              <ApplicantApplications user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/new-application"
          element={
            user?.role === 'Applicant / Utility Agency' ? (
              <NewApplication user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/my-applications"
          element={
            user?.role === 'Applicant / Utility Agency' ? (
              <MyApplications user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/work-completion"
          element={
            user?.role === 'Applicant / Utility Agency' ? (
              <WorkCompletionLayout user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        >
          <Route index element={<Navigate to="report" replace />} />
          <Route path="report" element={<ReportTab />} />
          <Route path="inspection" element={<InspectionTab />} />
          <Route path="verification" element={<VerificationTab />} />
          <Route path="certificate" element={<CertificateTab />} />
        </Route>

        <Route
          path="/zone-dashboard"
          element={
            user?.role === 'Zonal Officer' ? (
              <ZoneDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/zone-applications"
          element={
            user?.role === 'Zonal Officer' ? (
              <ZoneApplications user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/zone-overview"
          element={
            user?.role === 'Zonal Officer' ? (
              <ZoneOverview user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/zone-pendency"
          element={
            user?.role === 'Zonal Officer' ? (
              <ZonePendency user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/zone-reports"
          element={
            user?.role === 'Zonal Officer' ? (
              <ZoneReports user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/zone-penalties"
          element={
            user?.role === 'Zonal Officer' ? (
              <ZonePenalties user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        

        <Route path="/noc-portal" element={<NOCPortal />} />
      </Routes>
    </Router>
  )
}

export default App
