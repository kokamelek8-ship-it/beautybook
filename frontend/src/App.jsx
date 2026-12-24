import Footer from './components/Footer.jsx';
import ForSalons from './components/ForSalons.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Services from './components/Services.jsx';
import { en as text } from './content/en.js';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">{text.skipLink}</a>
      <Header text={text.header} />
      <main id="main">
        <Hero text={text.hero} />
        <HowItWorks text={text.howItWorks} />
        <Services text={text.services} />
        <ForSalons text={text.forSalons} />
      </main>
      <Footer text={text.footer} />
    </>
  );
}
