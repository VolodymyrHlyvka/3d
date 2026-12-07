import { useEffect, useRef, useState } from 'react';

const EMAIL = 'kate.3dvisualizer@gmail.com';

function EmailContact({ text }) {
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);
  const reset = useRef();

  useEffect(() => () => clearTimeout(reset.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setStatus('emailCopied');
      setCopied(true);
      clearTimeout(reset.current);
      reset.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setStatus('copyFailed');
      setCopied(false);
    }
  }

  return (
    <div className="header-contact email-contact">
      <span>{text.navContact}</span>
      <div className="email-line">
        <a className="contact-address" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <button className="copy-email" type="button" onClick={copyEmail}>
          <span aria-hidden="true">{copied ? '✓' : '⧉'}</span>
          <span className="visually-hidden">{text.copyEmail}</span>
        </button>
      </div>
      <span className="visually-hidden copy-status" role="status">{text[status]}</span>
    </div>
  );
}

export default function SiteBar({ footer = false, text, language, setLanguage }) {
  const Bar = footer ? 'footer' : 'header';
  return (
    <Bar className={footer ? 'site-header footer-header' : 'site-header'} id={footer ? 'contact' : 'top'}>
    <a href="#top" className="brand" aria-label="Kate — Home">
      <span className="brand-name">KATE</span><span className="brand-rule"></span><span className="brand-sub">3D<br />VISUALIZER</span>
    </a>
    <div className="header-contacts">
      <EmailContact text={text} />
      <div className="header-contact">
        <span>Instagram</span>
        <a href="https://www.instagram.com/katya__3dvisualizer/">@katya__3dvisualizer</a>
      </div>
      <div className="header-contact">
        <span>LinkedIn</span>
        <a href="https://www.linkedin.com/in/kate-hlyvka-a237a41ba/">Kate Hlyvka</a>
      </div>
    </div>
    <nav className="nav" aria-label={footer ? "Footer navigation" : "Main navigation"}><a id={footer ? undefined : "workNav"} href="#work">{text.navWork}</a><a href="#collaboration">{text.navCollab}</a><a href="#about">{text.navAbout}</a><a href="#contact">{text.navContact}</a></nav>
    <div className="languages" aria-label="Language">
      <button type="button" className={language === 'en' ? 'active' : undefined}
        aria-pressed={language === 'en'} onClick={() => setLanguage('en')}>EN</button>
      <span className="lang-slash">/</span>
      <button type="button" className={language === 'uk' ? 'active' : undefined}
        aria-pressed={language === 'uk'} onClick={() => setLanguage('uk')}>UA</button>
    </div>
    </Bar>
  );
}
