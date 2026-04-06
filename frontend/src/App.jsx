import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth/AuthContext.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import UserPage from "./pages/UserPage.jsx";
import AuditorPage from "./pages/AuditorPage.jsx";
import ViewerPage from "./pages/ViewerPage.jsx";

function RoleRoute({ role, children }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="shell center">
        <p className="muted">Loading…</p>
      </div>
    );
  }
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  if (user.role !== role) {
    return <Navigate to={`/${user.role}`} replace />;
  }
  return children;
}

export default function App() {
  const { user, loading } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={user && !loading ? <Navigate to={`/${user.role}`} replace /> : <LoginPage />} />
      <Route path="/member" element={<Navigate to="/user" replace />} />
      <Route path="/staff" element={<Navigate to="/auditor" replace />} />
      <Route
        path="/admin"
        element={
          <RoleRoute role="admin">
            <AdminPage />
          </RoleRoute>
        }
      />
      <Route
        path="/user"
        element={
          <RoleRoute role="user">
            <UserPage />
          </RoleRoute>
        }
      />
      <Route
        path="/auditor"
        element={
          <RoleRoute role="auditor">
            <AuditorPage />
          </RoleRoute>
        }
      />
      <Route
        path="/viewer"
        element={
          <RoleRoute role="viewer">
            <ViewerPage />
          </RoleRoute>
        }
      />
      <Route path="/" element={<Navigate to={user ? `/${user.role}` : "/login"} replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
