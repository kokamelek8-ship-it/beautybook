export default function HowItWorks({ text }) {
  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <h2>{text.title}</h2>
        <ol className="steps">
          {text.steps.map((step, index) => (
            <li key={step.title}>
              <span className="steps__number" aria-hidden="true">{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
