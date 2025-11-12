export default function HomePage() {
  return (
    <section className="center">
      <h1>Welcome to the Crewmate Creator!</h1>
      <p className="small" style={{ marginTop: 8 }}>
        Create your own set of crewmates, then view, edit, and manage them.
      </p>
      <div style={{ marginTop: 32 }}>
        <img
          src="https://raw.githubusercontent.com/encharm/Font-Awesome-SVG-PNG/master/black/svg/spaceship.svg"
          width="180"
          alt="Spaceship"
          style={{ opacity: 0.8 }}
        />
      </div>
    </section>
  );
}
