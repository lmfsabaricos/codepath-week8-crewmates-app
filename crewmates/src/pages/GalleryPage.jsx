import { useEffect, useState } from 'react';
import { listCrew } from '../api/crewmates.js';
import CrewmateCard from '../components/CrewmateCard.jsx';
import { Link } from 'react-router-dom';

export default function GalleryPage() {
  const [crew, setCrew] = useState(null);
  const [err, setErr] = useState('');

  async function load() {
    try {
      setErr('');
      setCrew(await listCrew());
    } catch (e) {
      setErr(e.message);
    }
  }

  useEffect(() => { load(); }, []);

  if (err) return <p className="card">Error: {err}</p>;
  if (!crew) return <p className="card">Loading…</p>;

  return (
    <section className="grid" style={{ gap: 12 }}>
      <h2 className="center">Your Crewmate Gallery!</h2>

      {crew.length === 0 ? (
        <div className="card center">
          <p>You haven't made a crewmate yet!</p>
          <Link className="btn" to="/create">Create one here!</Link>
        </div>
      ) : (
        <>
          <div className="small">Sorted by creation date (newest first)</div>
          <div className="row">
            {crew.map((c) => (
              <div key={c.id} style={{ flex: '1 1 280px' }}>
                <CrewmateCard c={c} />
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
