import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext.jsx";

const labels = {
  admin: { title: "Administrator", accent: "var(--accent-admin)" },
  user: { title: "User", accent: "var(--accent-member)" },
  auditor: { title: "Auditor", accent: "var(--accent-staff)" },
  viewer: { title: "Viewer", accent: "var(--accent-viewer)" },
  member: { title: "User", accent: "var(--accent-member)" },
  staff: { title: "Auditor", accent: "var(--accent-staff)" },
};

export default function RoleLayout({ role, children, extra }) {
  const { user, logout } = useAuth();
  const meta = labels[role] ?? labels.user;

  return (
    <div className="shell dashboard">
      <aside className="sidebar" style={{ borderColor: meta.accent }}>
        <div className="sidebar-brand">
          <span className="logo-mark small">BAC</span>
          <div>
            <p className="eyebrow" style={{ color: meta.accent }}>
              {meta.title}
            </p>
            <strong>{user?.full_name || user?.email}</strong>
          </div>
        </div>
        <nav className="sidebar-nav">
          <span className="nav-current">Dashboard</span>
          <Link className="nav-link" to="/login" onClick={() => logout()}>
            Sign out
          </Link>
        </nav>
        {extra}
      </aside>
      <main className="main-panel">{children}</main>
    </div>
  );
}
