import { useEffect, useState } from "react";
import * as api from "../api.js";
import RoleLayout from "../components/RoleLayout.jsx";
import AccessLevelsExplainer from "../components/AccessLevelsExplainer.jsx";

export default function ViewerPage() {
  const [message, setMessage] = useState("");
  const [access, setAccess] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [portal, a] = await Promise.all([api.fetchPortal("viewer"), api.fetchMyAccess()]);
        if (!cancelled) {
          setMessage(portal.message);
          setAccess(a);
        }
      } catch (e) {
        if (!cancelled) setMessage(e.message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <RoleLayout role="viewer">
      <header className="page-head">
        <h1>Viewer dashboard</h1>
        <p className="muted">Read-oriented visibility — no chain admin tools</p>
      </header>
      <section className="panel">
        <h2>Portal</h2>
        <p>{message}</p>
      </section>
      <AccessLevelsExplainer />
      <section className="panel">
        <h2>Folders visible to you</h2>
        <p className="muted small">
          Admins typically assign <code>read</code> for viewers. You do not see raw chain blocks (auditors do).
        </p>
        {!access?.grants?.length ? (
          <p className="muted">No grants recorded for your account yet.</p>
        ) : (
          <ul className="kv">
            {access.grants.map((g) => (
              <li key={g.folder_id}>
                <span>
                  {g.folder_name} <span className="muted">({g.level})</span>
                </span>
                <strong>{g.capabilities.join(", ")}</strong>
              </li>
            ))}
          </ul>
        )}
      </section>
    </RoleLayout>
  );
}
