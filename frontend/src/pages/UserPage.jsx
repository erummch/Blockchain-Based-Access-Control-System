import { useCallback, useEffect, useState } from "react";
import * as api from "../api.js";
import RoleLayout from "../components/RoleLayout.jsx";

function randomTemplate() {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin);
}

export default function UserPage() {
  const [message, setMessage] = useState("");
  const [access, setAccess] = useState(null);
  const [bio, setBio] = useState(null);
  const [bioBusy, setBioBusy] = useState(false);
  const [bioErr, setBioErr] = useState("");

  const refreshBio = useCallback(async () => {
    const status = await api.biometricStatus();
    setBio(status);
  }, []);

  const refreshAccess = useCallback(async () => {
    const data = await api.fetchMyAccess();
    setAccess(data);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const portal = await api.fetchPortal("user");
        if (!cancelled) setMessage(portal.message);
        await Promise.all([refreshAccess(), refreshBio()]);
      } catch (e) {
        if (!cancelled) setMessage(e.message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [refreshAccess, refreshBio]);

  async function simulateEnroll() {
    setBioErr("");
    setBioBusy(true);
    try {
      await api.enrollBiometric(randomTemplate(), "Week 3 demo — synthetic template");
      await refreshBio();
    } catch (e) {
      setBioErr(e.message);
    } finally {
      setBioBusy(false);
    }
  }

  const extra = (
    <div className="sidebar-extra">
      <p className="muted small">Biometric enrollment (demo)</p>
      <button type="button" className="btn ghost small" onClick={simulateEnroll} disabled={bioBusy || bio?.enrolled}>
        {bio?.enrolled ? "Enrolled" : bioBusy ? "Enrolling…" : "Simulate biometric enroll"}
      </button>
      {bioErr && <p className="error small">{bioErr}</p>}
    </div>
  );

  return (
    <RoleLayout role="user" extra={extra}>
      <header className="page-head">
        <h1>User dashboard</h1>
        <p className="muted">Your on-chain folder grants</p>
      </header>
      <section className="panel">
        <h2>Portal</h2>
        <p>{message}</p>
      </section>
      <section className="panel">
        <h2>My access</h2>
        <p className="muted small">
          Effective permissions are derived by replaying chain blocks (latest grant per folder wins).
        </p>
        {!access?.grants?.length ? (
          <p className="muted">No folder grants yet. Ask an admin to record access for your email.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Folder</th>
                <th>Level</th>
                <th>Capabilities</th>
              </tr>
            </thead>
            <tbody>
              {access.grants.map((g) => (
                <tr key={g.folder_id}>
                  <td>
                    <strong>{g.folder_name}</strong>
                    <span className="muted small block">{g.folder_id}</span>
                  </td>
                  <td>
                    <code>{g.level}</code>
                  </td>
                  <td>{g.capabilities.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </RoleLayout>
  );
}
