export default function ConfirmDialog({ title, busy, onConfirm, onCancel }) {
  return (
    <div className="overlay" onClick={onCancel}>
      <div className="dialog" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <h3>Delete this blog?</h3>
        <p>“{title}” will be permanently deleted.</p>
        <div className="row">
          <button className="btn" onClick={onCancel}>Cancel</button>
          <button className="btn danger" disabled={busy} onClick={onConfirm}>{busy ? 'Deleting…' : 'Delete'}</button>
        </div>
      </div>
    </div>
  );
}
