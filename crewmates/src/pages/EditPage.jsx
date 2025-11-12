import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AttributePicker from '../components/AttributePicker.jsx';
import { getCrew, updateCrew, deleteCrew } from '../api/crewmates.js';

const COLOR_OPTIONS = ['Red', 'Green', 'Blue', 'Purple', 'Yellow', 'Orange', 'Pink', 'Rainbow'];
const SPEED_OPTIONS = [1, 1.5, 2, 2.5, 3];

export default function EditPage() {
  const { id } = useParams();
  const nav = useNavigate();

  const [name, setName] = useState('');
  const [speed, setSpeed] = useState(SPEED_OPTIONS[2]);
  const [color, setColor] = useState(COLOR_OPTIONS[0]);
  const [loaded, setLoaded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function load() {
    try {
      setErr('');
      const c = await getCrew(id);
      setName(c.name);
      setSpeed(Number(c.speed));
      setColor(c.color);
      setLoaded(true);
    } catch (e) {
      setErr(e.message);
    }
  }

  useEffect(() => { load(); }, [id]);

  async function onSave(e) {
    e.preventDefault();
    try {
      setBusy(true);
      await updateCrew(id, { name: name.trim(), speed: Number(speed), color });
      await load(); // reflect immediately on the form
      alert('Updated!');
    } catch (e) {
      alert(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function onDelete() {
    if (!confirm('Delete this crewmate?')) return;
    try {
      setBusy(true);
      await deleteCrew(id);
      nav('/crew'); // removed from summary page
    } catch (e) {
      alert(e.message);
    } finally {
      setBusy(false);
    }
  }

  if (err) return <p className="card">Error: {err}</p>;
  if (!loaded) return <p className="card">Loading…</p>;

  return (
    <section className="grid" style={{ gap: 16 }}>
      <h2 className="center">Update Your Crewmate :)</h2>

      <div className="card center">
        <strong>Current Crewmate Info:</strong><br />
        Name: {name || '(blank)'} , Speed: {speed}, Color: {color}
      </div>

      <form className="grid" onSubmit={onSave}>
        <div className="card grid">
          <label>
            <div>Name</div>
            <input className="input" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
        </div>

        <AttributePicker label="Speed (mph)" options={SPEED_OPTIONS} value={speed} onChange={setSpeed} />
        <AttributePicker label="Color" options={COLOR_OPTIONS} value={color} onChange={setColor} />

        <div className="row" style={{ marginTop: 8 }}>
          <button className="btn" disabled={busy}>{busy ? 'Saving…' : 'Update Crewmate'}</button>
          <button type="button" className="btn danger" onClick={onDelete} disabled={busy}>Delete Crewmate</button>
          <Link className="link" to={`/crew/${id}`}>View Details</Link>
        </div>
      </form>
    </section>
  );
}
