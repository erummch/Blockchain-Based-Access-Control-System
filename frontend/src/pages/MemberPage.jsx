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

export default function MemberPage() {
  const [message, setMessage] = useState("");
  const [bio, setBio] = useState(null);
  const [bioBusy, setBioBusy] = useState(false);
  const [bioErr, setBioErr] = useState("");

  const refreshBio = useCallback(async () => {
    const status = await api.biometricStatus();
    setBio(status);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const portal = await api.fetchPortal("member");
        if (!cancelled) setMessage(portal.message);
        await refreshBio();
      } catch (e) {
        if (!cancelled) setMessage(e.message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [refreshBio]);

  async function simulateEnroll() {
    setBioErr("");
    setBioBusy(true);
    try {
      await api.enrollBiometric(randomTemplate(), "Week 2 demo — synthetic template");
      await refreshBio();
    } catch (e) {
      setBioErr(e.message);
    } finally {
      setBioBusy(false);
    }
  }

  const extra = (
    <div className="sidebar-extra">
      <p className="muted small">Try biometric enrollment (demo)</p>
      <button type="button" className="btn ghost small" onClick={simulateEnroll} disabled={bioBusy || bio?.enrolled}>
        {bio?.enrolled ? "Already enrolled" : bioBusy ? "Enrolling…" : "Simulate biometric enroll"}
      </button>
      {bioErr && <p className="error small">{bioErr}</p>}
    </div>
  );

  return (
    <RoleLayout role="member" extra={extra}>
      <header className="page-head">
        <h1>Member home</h1>
        <p className="muted">Your role-scoped workspace</p>
      </header>
      <section className="panel">
        <h2>Portal</h2>
        <p>{message}</p>
      </section>
      <section className="panel">
        <h2>Biometric status</h2>
        <p className="muted small">
          In production, templates come from the device SDK (fingerprint / face). Here we send random bytes as a stand-in.
        </p>
        <ul className="kv">
          <li>
            <span>Enrolled</span>
            <strong>{bio ? (bio.enrolled ? "Yes" : "No") : "…"}</strong>
          </li>
        </ul>
      </section>
    </RoleLayout>
  );
}
