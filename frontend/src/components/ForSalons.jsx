export default function ForSalons({ text }) {
  return (
    <section id="for-salons" className="section section--plum">
      <div className="container">
        <div className="salons__intro">
          <h2>{text.title}</h2>
          <p>{text.intro}</p>
        </div>
        <ul className="salons__points">
          {text.points.map((point) => (
            <li key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
