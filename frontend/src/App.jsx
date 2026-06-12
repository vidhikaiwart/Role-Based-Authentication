import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import ManagerPanel from './pages/ManagerPanel';
import EmployeeProfile from './pages/EmployeeProfile';
import AccessDenied from './pages/AccessDenied';
import ProtectedRoute from './routes/ProtectedRoute';
import Sidebar from './components/Sidebar';
import { ROLES } from './utils/roles';

function App() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <Router>
      <div className="flex min-h-screen bg-slate-950">
        <Sidebar />
        <main className={`flex-1 transition-all duration-300 ${isAuthenticated ? 'ml-64' : ''}`}>
          <Routes>
            <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} />
            <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
            <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.MANAGER, ROLES.EMPLOYEE]}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <AdminPanel />
                </ProtectedRoute>
              }
            />

            <Route
              path="/manager"
              element={
                <ProtectedRoute allowedRoles={[ROLES.MANAGER]}>
                  <ManagerPanel />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute allowedRoles={[ROLES.EMPLOYEE]}>
                  <EmployeeProfile />
                </ProtectedRoute>
              }
            />

            <Route path="/access-denied" element={<AccessDenied />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
