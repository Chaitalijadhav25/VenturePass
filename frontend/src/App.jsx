import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Unauthorized from './pages/Unauthorized';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import AdminLogin from './pages/AdminLogin';
import Competitions from './pages/Competitions/Competitions';
import CompetitionDetails from './pages/Competitions/CompetitionDetails';
import CompetitionRegister from './pages/Competitions/CompetitionRegister';
import CompetitionConfirmation from './pages/Competitions/CompetitionConfirmation';
import CompetitionsAdmin from './pages/Admin/CompetitionsAdmin';
import WorkshopsAdmin from './pages/Admin/WorkshopsAdmin';
import RegistrationsAdmin from './pages/Admin/RegistrationsAdmin';
import Workshops from './pages/Workshops';
import { useAuth } from './context/AuthContext';

function LandingRoute() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Home />;
}

function AppFallback() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Home />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingRoute />} />
      <Route path="/competitions" element={<Competitions />} />
      <Route path="/competitions/:id" element={<CompetitionDetails />} />
      <Route path="/competitions/:id/register" element={<ProtectedRoute allowedRoles={['user']}><CompetitionRegister /></ProtectedRoute>} />
      <Route path="/competitions/:id/confirmation" element={<ProtectedRoute allowedRoles={['user']}><CompetitionConfirmation /></ProtectedRoute>} />
      <Route path="/workshops" element={<Workshops />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['user']}><UserDashboard /></ProtectedRoute>} />
      <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      <Route path="/admin/competitions" element={<AdminRoute><CompetitionsAdmin /></AdminRoute>} />
      <Route path="/admin/workshops" element={<AdminRoute><WorkshopsAdmin /></AdminRoute>} />
      <Route path="/admin/registrations" element={<AdminRoute><RegistrationsAdmin /></AdminRoute>} />
      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<AppFallback />} />
    </Routes>
  );
}
