import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCrew } from '../api/crewmates.js';

export default function DetailPage() {
  const { id } = useParams();
  const [c, setC] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    (async () => {
      try {
        setErr('');
        setC(await getCrew(id));
      } catch (e) {
        setErr(e.message);
      }
    })();
  }, [id]);

  if (err) return <p className="card">Error: {err}</p>;
  if (!c) return <p className="card">Loading…</p>;

  return (
    <section className="grid" style={{ gap: 12 }}>
      <h2>{c.name}</h2>
      <div className="card">
        <div className="row" style={{ gap: 12 }}>
          <span className="tag">Speed {Number(c.speed)}</span>
          <span className="tag">{c.color}</span>
        </div>
        <p className="small" style={{ marginTop: 10 }}>
          Created at: {new Date(c.created_at).toLocaleString()}
        </p>
        <p className="small">ID: {c.id}</p>
      </div>

      <div className="row">
        <Link className="link" to={`/crew/${c.id}/edit`}>Edit</Link>
        <Link className="link" to="/crew">Back to Gallery</Link>
      </div>
    </section>
  );
}
