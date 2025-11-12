import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AttributePicker from '../components/AttributePicker.jsx';
import { createCrew } from '../api/crewmates.js';

const COLOR_OPTIONS = ['Red', 'Green', 'Blue', 'Purple', 'Yellow', 'Orange', 'Pink', 'Rainbow'];
const SPEED_OPTIONS = [1, 1.5, 2, 2.5, 3]; // clickable choices for rubric

export default function CreatePage() {
  const nav = useNavigate();

  const [name, setName] = useState('');
  const [speed, setSpeed] = useState(SPEED_OPTIONS[2]); // default 2
  const [color, setColor] = useState(COLOR_OPTIONS[0]);
  const [busy, setBusy] = useState(false);

  const valid = name.trim().length > 0;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!valid || busy) return;
    try {
      setBusy(true);
      const row = await createCrew({ name: name.trim(), speed: Number(speed), color });
      nav(`/crew/${row.id}`); // unique URL detail page
    } catch (e) {
      alert(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="grid" style={{ gap: 16 }}>
      <h2 className="center">Create a New Crewmate</h2>

      <form className="grid" onSubmit={handleSubmit}>
        <div className="card grid">
          <label>
            <div>Name</div>
            <input
              className="input"
              placeholder="Enter crewmate's name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
        </div>

        <AttributePicker
          label="Speed (mph)"
          options={SPEED_OPTIONS}
          value={speed}
          onChange={setSpeed}
        />

        <AttributePicker
          label="Color"
          options={COLOR_OPTIONS}
          value={color}
          onChange={setColor}
        />

        <div className="row">
          <button className="btn" disabled={!valid || busy}>
            {busy ? 'Creating…' : 'Create Crewmate'}
          </button>
        </div>
      </form>
    </section>
  );
}
