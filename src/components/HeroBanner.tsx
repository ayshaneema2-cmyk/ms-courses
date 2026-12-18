import patternBook1 from '../assets/pattern-book-1.svg';
import patternPencil from '../assets/pattern-pencil.svg';
import patternBooksApple from '../assets/pattern-books-apple.svg';
import patternChalkboard from '../assets/pattern-chalkboard.svg';
import patternBulb from '../assets/pattern-bulb.svg';
import patternAtom from '../assets/pattern-atom.svg';
import patternFlask from '../assets/pattern-flask.svg';
import patternGlobe from '../assets/pattern-globe.svg';
import patternBook2 from '../assets/pattern-book-2.svg';
import patternEraser from '../assets/pattern-eraser.svg';
import patternBell from '../assets/pattern-bell.svg';

import heroGlowTop from '../assets/hero-glow-top.svg';
import heroGlowBottom from '../assets/hero-glow-bottom.svg';
import heroFlask from '../assets/hero-flask.svg';
import heroGradCap from '../assets/hero-grad-cap.svg';
import heroBookYellow from '../assets/hero-book-yellow.svg';
import heroBookTeal from '../assets/hero-book-teal.svg';
import heroBookNavy from '../assets/hero-book-navy.svg';
import heroApple from '../assets/hero-apple.svg';
import heroBookLine from '../assets/hero-book-line.svg';
import heroAppleHighlight from '../assets/hero-apple-highlight.svg';
import heroCertBg from '../assets/hero-cert-bg.svg';
import heroCertLines from '../assets/hero-cert-lines.svg';
import heroCertSeal from '../assets/hero-cert-seal.svg';
import heroAtom from '../assets/hero-atom.svg';
import heroGlobe from '../assets/hero-globe.svg';
import { type BatchCourse } from '../data/landingData';

function PatternTile() {
  return (
    <div className="hero-pattern-tile" aria-hidden="true">
      <div className="pt-item pt-book-1">
        <img src={patternBook1} alt="" className="pt-book-1-img" />
      </div>
      <div className="pt-item pt-pencil">
        <img src={patternPencil} alt="" />
      </div>
      <div className="pt-item pt-books-apple">
        <img src={patternBooksApple} alt="" />
      </div>
      <div className="pt-item pt-chalkboard">
        <img src={patternChalkboard} alt="" />
      </div>
      <div className="pt-item pt-bulb">
        <img src={patternBulb} alt="" />
      </div>
      <div className="pt-item pt-atom">
        <img src={patternAtom} alt="" />
      </div>
      <div className="pt-item pt-flask">
        <img src={patternFlask} alt="" />
      </div>
      <div className="pt-item pt-globe">
        <img src={patternGlobe} alt="" />
      </div>
      <div className="pt-item pt-book-2">
        <img src={patternBook2} alt="" />
      </div>
      <div className="pt-item pt-eraser">
        <img src={patternEraser} alt="" />
      </div>
      <div className="pt-item pt-bell">
        <img src={patternBell} alt="" />
      </div>
    </div>
  );
}

const ROW_1_XS = [0, 398, 796, 1194, 1592];
const ROW_23_XS = [0, 397, 794, 1191, 1588];

export default function HeroBanner({ batch }: { batch: BatchCourse }) {
  return (
    <section id="hero" className="hero-banner" data-node-id="84:681">
      <div className="hero-pattern-layer" aria-hidden="true">
        <div className="hero-pattern-row" style={{ top: 0 }}>
          {ROW_1_XS.map((x) => (
            <div key={`r1-${x}`} className="hero-pattern-cell" style={{ left: x }}>
              <PatternTile />
            </div>
          ))}
        </div>
        <div className="hero-pattern-row" style={{ top: 269 }}>
          {ROW_23_XS.map((x) => (
            <div key={`r2-${x}`} className="hero-pattern-cell" style={{ left: x }}>
              <PatternTile />
            </div>
          ))}
        </div>
        <div className="hero-pattern-row" style={{ top: 538 }}>
          {ROW_23_XS.map((x) => (
            <div key={`r3-${x}`} className="hero-pattern-cell" style={{ left: x }}>
              <PatternTile />
            </div>
          ))}
        </div>
      </div>

      <div className="hero-overlay-stage" data-node-id="84:3760">
        {/* Top-right & bottom-left atmospheric blue glows */}
        <div className="hero-glow-top-wrap" aria-hidden="true">
          <div className="hero-glow-top-rot">
            <div className="hero-glow-inner">
              <img src={heroGlowTop} alt="" className="hero-glow-img" />
            </div>
          </div>
        </div>
        <div className="hero-glow-bottom-wrap" aria-hidden="true">
          <div className="hero-glow-bottom-rot">
            <div className="hero-glow-inner">
              <img src={heroGlowBottom} alt="" className="hero-glow-img" />
            </div>
          </div>
        </div>

        {/* Floating vector education illustrations */}
        <div className="hero-float-canvas" aria-hidden="true">
          {/* Flask (top-left) */}
          <img
            src={heroFlask}
            alt=""
            className="hero-float-flask"
            width={38}
            height={51}
          />

          {/* Graduation cap */}
          <div className="hero-float-gradcap">
            <img
              src={heroGradCap}
              alt=""
              width={52}
              height={58}
            />
          </div>

          {/* Books + Apple cluster */}
          <div className="hero-float-books">
            <img src={heroBookYellow} alt="" className="hero-book-yellow" />
            <img src={heroBookTeal} alt="" className="hero-book-teal" />
            <img src={heroBookNavy} alt="" className="hero-book-navy" />
            <img src={heroApple} alt="" className="hero-apple" />
            <img src={heroBookLine} alt="" className="hero-book-line-1" />
            <img src={heroBookLine} alt="" className="hero-book-line-2" />
            <img src={heroAppleHighlight} alt="" className="hero-apple-highlight" />
          </div>

          {/* Certificate / Diploma */}
          <div className="hero-float-cert">
            <img src={heroCertBg} alt="" className="hero-cert-bg" />
            <img src={heroCertLines} alt="" className="hero-cert-lines" />
            <img src={heroCertSeal} alt="" className="hero-cert-seal" />
          </div>

          {/* Atom */}
          <div className="hero-float-atom">
            <img src={heroAtom} alt="" width={74} height={84} />
          </div>

          {/* Globe */}
          <div className="hero-float-globe">
            <img src={heroGlobe} alt="" width={80} height={86} />
          </div>
        </div>

        {/* Center hero typography */}
        <div className="hero-text-content">
          <h1 className="hero-headline" data-node-id="84:3771">
            Learn Better. Prepare Smarter. Achieve More.
          </h1>
          <p className="hero-subheadline" data-node-id="84:3772">
            {batch === 'rms'
              ? 'Complete academic support for students across SSLC.'
              : batch === 'junior'
                ? 'Complete academic support for students across class 7, 8 & 9.'
                : 'Complete academic support for students across Science and Commerce.'}
          </p>
        </div>
      </div>
    </section>
  );
}
