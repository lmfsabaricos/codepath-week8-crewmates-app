import { Link } from 'react-router-dom';

export default function CrewmateCard({ c }) {
  return (
    <div className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <strong>{c.name}</strong>
        <span className="small">{new Date(c.created_at).toLocaleString()}</span>
      </div>
      <div className="row" style={{ marginTop: 8 }}>
        <span className="tag">Speed {Number(c.speed)}</span>
        <span className="tag">{c.color}</span>
      </div>
      <div className="row" style={{ marginTop: 8 }}>
        <Link className="link" to={`/crew/${c.id}`}>Details</Link>
        <Link className="link" to={`/crew/${c.id}/edit`}>Edit</Link>
      </div>
    </div>
  );
}
