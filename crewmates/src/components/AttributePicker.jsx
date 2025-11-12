export default function AttributePicker({ label, options, value, onChange }) {
  return (
    <div className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <strong>{label}</strong>
        <span className="small">click to choose</span>
      </div>
      <div className="row" style={{ marginTop: 8 }}>
        {options.map((opt) => (
          <button
            key={String(opt)}
            type="button"
            className="btn"
            aria-pressed={value === opt}
            onClick={() => onChange(opt)}
          >
            {String(opt)}
          </button>
        ))}
      </div>
    </div>
  );
}
