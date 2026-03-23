import { useEffect, useState } from "react";
import * as api from "../api.js";
import RoleLayout from "../components/RoleLayout.jsx";

export default function StaffPage() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const portal = await api.fetchPortal("staff");
        if (!cancelled) setMessage(portal.message);
      } catch (e) {
        if (!cancelled) setMessage(e.message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <RoleLayout role="staff">
      <header className="page-head">
        <h1>Staff operations</h1>
        <p className="muted">Operational view — Week 2 scaffold</p>
      </header>
      <section className="panel">
        <h2>Portal</h2>
        <p>{message}</p>
      </section>
      <section className="panel">
        <h2>Next steps</h2>
        <p className="muted small">Later weeks: link staff actions to on-chain access policies and audit logs.</p>
      </section>
    </RoleLayout>
  );
}
