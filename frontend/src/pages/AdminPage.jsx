import { useCallback, useEffect, useState } from "react";
import * as api from "../api.js";
import RoleLayout from "../components/RoleLayout.jsx";
import AccessLevelsExplainer from "../components/AccessLevelsExplainer.jsx";

export default function AdminPage() {
  const [message, setMessage] = useState("");
  const [bio, setBio] = useState(null);
  const [folders, setFolders] = useState([]);
  const [grantee, setGrantee] = useState("");
  const [folderId, setFolderId] = useState("");
  const [level, setLevel] = useState("read_write");
  const [grantMsg, setGrantMsg] = useState("");
  const [grantBusy, setGrantBusy] = useState(false);

  const load = useCallback(async () => {
    const [portal, status, folderList] = await Promise.all([
      api.fetchPortal("admin"),
      api.biometricStatus(),
      api.fetchFolders(),
    ]);
    setMessage(portal.message);
    setBio(status);
    setFolders(folderList);
    setFolderId((prev) => prev || (folderList[0]?.id ?? ""));
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        await load();
      } catch (e) {
        if (!cancelled) setMessage(e.message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [load]);

  async function submitGrant(e) {
    e.preventDefault();
    setGrantMsg("");
    setGrantBusy(true);
    try {
      const res = await api.grantFolderAccess(grantee.trim(), folderId, level);
      setGrantMsg(`Recorded on chain — block #${res.block_index} (${res.block_hash.slice(0, 16)}…)`);
      setGrantee("");
    } catch (err) {
      setGrantMsg(err.message || "Grant failed");
    } finally {
      setGrantBusy(false);
    }
  }

  return (
    <RoleLayout role="admin">
      <header className="page-head">
        <h1>Admin dashboard</h1>
        <p className="muted">Week 3 — folder access recorded on the permission chain</p>
      </header>
      <section className="panel">
        <h2>Portal</h2>
        <p>{message}</p>
      </section>
      <AccessLevelsExplainer />
      <section className="panel">
        <h2>Record folder access on chain</h2>
        <p className="muted small">Grantee must already be registered. Each grant appends an immutable block linked by hash.</p>
        <form className="form grant-form" onSubmit={submitGrant}>
          <label className="label">
            Grantee email
            <input className="input" type="email" value={grantee} onChange={(e) => setGrantee(e.target.value)} required />
          </label>
          <label className="label">
            Folder
            <select className="input" value={folderId} onChange={(e) => setFolderId(e.target.value)}>
              {folders.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} ({f.id})
                </option>
              ))}
            </select>
          </label>
          <label className="label">
            Permission level
            <select className="input" value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="full_control">Full control</option>
              <option value="read_write">Read / Write</option>
              <option value="read">Read only</option>
            </select>
          </label>
          <button type="submit" className="btn primary" disabled={grantBusy}>
            {grantBusy ? "Recording…" : "Grant & append block"}
          </button>
        </form>
        {grantMsg && <p className={grantMsg.startsWith("Recorded") ? "success small" : "error small"}>{grantMsg}</p>}
      </section>
      <section className="panel">
        <h2>Authentication data</h2>
        <p className="muted small">
          Passwords: bcrypt. Biometrics: template hash only.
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
