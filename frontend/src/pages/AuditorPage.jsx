import { useEffect, useState } from "react";
import * as api from "../api.js";
import RoleLayout from "../components/RoleLayout.jsx";

export default function AuditorPage() {
  const [message, setMessage] = useState("");
  const [blocks, setBlocks] = useState(null);
  const [verify, setVerify] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [portal, b, v] = await Promise.all([
          api.fetchPortal("auditor"),
          api.fetchChainBlocks(),
          api.verifyChain(),
        ]);
        if (!cancelled) {
          setMessage(portal.message);
          setBlocks(b);
          setVerify(v);
        }
      } catch (e) {
        if (!cancelled) setErr(e.message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <RoleLayout role="auditor">
      <header className="page-head">
        <h1>Auditor dashboard</h1>
        <p className="muted">Permission chain audit trail</p>
      </header>
      <section className="panel">
        <h2>Portal</h2>
        <p>{message}</p>
        {err && <p className="error">{err}</p>}
      </section>
      <section className="panel">
        <h2>Chain integrity</h2>
        {verify ? (
          <ul className="kv">
            <li>
              <span>Valid</span>
              <strong>{verify.valid ? "Yes" : "No"}</strong>
            </li>
            <li>
              <span>Blocks</span>
              <strong>{verify.block_count}</strong>
            </li>
          </ul>
        ) : (
          <p className="muted">…</p>
        )}
      </section>
      <section className="panel">
        <h2>Blocks (folder grants & genesis)</h2>
        {!blocks?.length ? (
          <p className="muted">No blocks.</p>
        ) : (
          <div className="chain-scroll">
            {blocks.map((b) => (
              <article key={b.index} className="chain-card">
                <header>
                  <strong>#{b.index}</strong>{" "}
                  <code className="small">{b.block_hash.slice(0, 24)}…</code>
                </header>
                <pre className="payload-pre">{JSON.stringify(b.payload, null, 2)}</pre>
              </article>
            ))}
          </div>
        )}
      </section>
    </RoleLayout>
  );
}
