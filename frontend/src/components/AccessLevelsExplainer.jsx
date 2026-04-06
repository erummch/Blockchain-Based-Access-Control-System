export default function AccessLevelsExplainer() {
  return (
    <section className="panel explainer">
      <h2>Access control: Full control vs Read/Write</h2>
      <p className="muted small">
        Folder permissions are recorded on the permission chain. Below is how this demo interprets each level (your course can map these to policy documents).
      </p>
      <div className="explainer-grid">
        <article className="explainer-card">
          <h3>Full control</h3>
          <ul className="small muted">
            <li>View, create, edit, and delete files in the folder.</li>
            <li>Change who else may access the folder (delegate access).</li>
            <li>Record new permission grants on the chain (admin workflow).</li>
          </ul>
        </article>
        <article className="explainer-card">
          <h3>Read / Write</h3>
          <ul className="small muted">
            <li>View and modify existing content; add new files where policy allows.</li>
            <li>Does <em>not</em> include changing access rules for other users.</li>
            <li>Does <em>not</em> include chain / ACL administration (reserved for full control in this prototype).</li>
          </ul>
        </article>
        <article className="explainer-card">
          <h3>Read only</h3>
          <ul className="small muted">
            <li>View permitted folders without write or ACL rights — typical for a <strong>Viewer</strong> grant.</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
