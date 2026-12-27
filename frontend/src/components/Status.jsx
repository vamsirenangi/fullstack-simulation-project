export function StatusBadge({ status }) {
  return <span className={'status ' + status}><span className="dot" />{status === 'active' ? 'Active' : 'Inactive'}</span>;
}

export function Loading() {
  return <p role="status" className="message">Loading…</p>;
}

export function ErrorMessage({ message }) {
  return message ? <p role="alert" className="error">{message}</p> : null;
}
