export default function Services({ text }) {
  return (
    <section id="services" className="section section--pink">
      <div className="container services">
        <h2>{text.title}</h2>
        <ul className="services__list">
          {text.items.map((item) => (
            <li key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
