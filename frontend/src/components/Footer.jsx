import logo from '../assets/logo-dark.svg';

export default function Footer({ text }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <img src={logo} alt="BeautyBook" width="180" height="48" />
        <div>
          <p className="footer__tagline">{text.tagline}</p>
          <p>{text.note}</p>
        </div>
      </div>
    </footer>
  );
}
