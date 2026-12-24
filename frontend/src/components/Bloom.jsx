// Decoration only: the flower from the logo, drawn large with fine gold lines.
const PETAL = 'M0 0C-62 -70 -66 -178 0 -270C66 -178 62 -70 0 0Z';
const BACK_PETALS = [-78, -39, 39, 78];
const FRONT_PETALS = [-56, 56, -20, 20];

export default function Bloom() {
  return (
    <svg className="bloom" viewBox="0 0 560 440" aria-hidden="true">
      <g transform="translate(280 330)">
        {BACK_PETALS.map((angle) => (
          <path key={angle} className="bloom__back" d={PETAL} transform={`rotate(${angle})`} />
        ))}
        {FRONT_PETALS.map((angle) => (
          <path key={angle} className="bloom__front" d={PETAL} transform={`rotate(${angle}) scale(0.88)`} />
        ))}
        <path className="bloom__centre" d={PETAL} transform="scale(0.72)" />
        {[-67, -30, 0, 30, 67].map((angle) => (
          <path key={angle} className="bloom__line" d={PETAL} transform={`rotate(${angle}) scale(1.08)`} />
        ))}
      </g>
      <path className="bloom__book" d="M272 420C214 372 136 352 40 356V296C136 292 214 316 272 360Z" />
      <path className="bloom__book" d="M288 420C346 372 424 352 520 356V296C424 292 346 316 288 360Z" />
    </svg>
  );
}
