export default function Pricing() {
  return (
    <section className="pricing">
      <div className="container">
        <h2>Cennik</h2>

        <div className="pricing__grid">
          <div className="card">
            <h3>Podstawowy</h3>
            <p>Od 0,09 zł</p>
          </div>

          <div className="card">
            <h3>Standard</h3>
            <p>Indywidualna wycena</p>
          </div>

          <div className="card">
            <h3>Premium</h3>
            <p>Projekt + realizacja</p>
          </div>
        </div>
      </div>
    </section>
  );
}