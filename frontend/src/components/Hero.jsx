import Bloom from './Bloom.jsx';

export default function Hero({ text }) {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <h1>
            {text.titleLines.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>
          <p className="hero__intro">{text.intro}</p>
          <a className="button" href="#how-it-works">{text.button}</a>
          <p className="hero__note">{text.note}</p>
        </div>
        <Bloom />
      </div>
    </section>
  );
}
