import { useEffect, useState } from "react";
import * as api from "../api.js";
import RoleLayout from "../components/RoleLayout.jsx";

export default function AdminPage() {
  const [message, setMessage] = useState("");
  const [bio, setBio] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [portal, status] = await Promise.all([api.fetchPortal("admin"), api.biometricStatus()]);
        if (!cancelled) {
          setMessage(portal.message);
          setBio(status);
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
    <RoleLayout role="admin">
      <header className="page-head">
        <h1>Admin console</h1>
        <p className="muted">Week 2 — front-end shell and authenticated API</p>
      </header>
      <section className="panel">
        <h2>Portal</h2>
        <p>{message}</p>
      </section>
      <section className="panel">
        <h2>Authentication data</h2>
        <p className="muted small">
          Passwords are hashed server-side with bcrypt. Biometric enrollment stores only a SHA-256 hash of the device
          template blob — never raw images.
        </p>
        <ul className="kv">
          <li>
            <span>Biometric enrolled</span>
            <strong>{bio ? (bio.enrolled ? "Yes" : "No") : "…"}</strong>
          </li>
        </ul>
      </section>
    </RoleLayout>
  );
}
