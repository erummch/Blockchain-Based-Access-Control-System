import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth/AuthContext.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import MemberPage from "./pages/MemberPage.jsx";
import StaffPage from "./pages/StaffPage.jsx";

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
      <Route
        path="/admin"
        element={
          <RoleRoute role="admin">
            <AdminPage />
          </RoleRoute>
        }
      />
      <Route
        path="/member"
        element={
          <RoleRoute role="member">
            <MemberPage />
          </RoleRoute>
        }
      />
      <Route
        path="/staff"
        element={
          <RoleRoute role="staff">
            <StaffPage />
          </RoleRoute>
        }
      />
      <Route path="/" element={<Navigate to={user ? `/${user.role}` : "/login"} replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
