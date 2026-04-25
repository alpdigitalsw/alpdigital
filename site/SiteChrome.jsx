// SiteChrome.jsx — persistent shell: nav + footer + scroll reveal helpers
const { useState: useStateChrome, useEffect: useEffectChrome } = React;

function useIsMobile() {
  const [mob, setMob] = useStateChrome(() => window.innerWidth < 780);
  useEffectChrome(() => {
    const h = () => setMob(window.innerWidth < 780);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);
  return mob;
}
window.useIsMobile = useIsMobile;

function MonogramMark({ size = 28 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" style={{ display: 'block', flexShrink: 0, color: 'var(--fg1)' }}>
      <path d="M 30 96 L 60 24 L 90 96" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="square" strokeLinejoin="miter"/>
      <rect x="36" y="104" width="48" height="6" fill="var(--alp-jade)"/>
    </svg>
  );
}
window.MonogramMark = MonogramMark;

function useScrollReveal() {
  useEffectChrome(() => {
    const els = document.querySelectorAll('[data-reveal]');
    els.forEach(el => el.classList.add('reveal-prime'));
    void document.body.offsetHeight;
    requestAnimationFrame(() => {
      els.forEach(el => el.classList.remove('reveal-prime'));
    });
  }, []);
}

function Reveal({ children, delay = 0, as: Tag = 'div', style = {}, ...rest }) {
  return (
    <Tag data-reveal style={{ ...style, animationDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

function SiteNav({ page, setPage, theme, setTheme }) {
  const [open, setOpen] = useStateChrome(false);
  const links = [
    { k: 'home', label: 'Home' },
    { k: 'services', label: 'Services' },
    { k: 'pricing', label: 'Pricing' },
    { k: 'about', label: 'About' },
  ];
  const go = (k) => { setPage(k); setOpen(false); window.scrollTo({ top: 0, behavior: 'instant' }); };
  return (
    <nav className="site-nav">
      <button className="site-mark" onClick={() => go('home')}>
        <MonogramMark size={30} />
        <span className="mark-a">ALP</span>
        <span className="mark-bar" />
        <span className="mark-b">DIGITAL</span>
      </button>
      <div className={`site-links ${open ? 'is-open' : ''}`}>
        {links.map(l => (
          <button key={l.k} onClick={() => go(l.k)}
            className={`site-link ${page === l.k ? 'is-active' : ''}`}>
            {l.label}
          </button>
        ))}
      </div>
      <div className="site-tools">
        <button className="theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} title="Toggle theme">
          {theme === 'dark' ? '☾' : '☀'}
        </button>
        <button className="site-cta" onClick={() => go('contact')}>
          Get in touch <span>→</span>
        </button>
        <button className="site-burger" onClick={() => setOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

function SiteFooter({ setPage }) {
  return (
    <footer className="site-footer">
      <div className="foot-top">
        <div className="foot-col">
          <div className="foot-mark">
            <MonogramMark size={28} />
            <span className="mark-a">ALP</span><span className="mark-bar" /><span className="mark-b">DIGITAL</span>
          </div>
          <p className="foot-pitch">Websites, photography, and ongoing care for local businesses across South Wales.</p>
        </div>
        <div className="foot-col">
          <div className="foot-head">Pages</div>
          {['home','services','pricing','about','contact'].map(k => (
            <button key={k} className="foot-link" onClick={() => { setPage(k); window.scrollTo({top:0}); }}>{k[0].toUpperCase()+k.slice(1)}</button>
          ))}
        </div>
        <div className="foot-col">
          <div className="foot-head">Contact</div>
          <div className="foot-kv"><span>Email</span><span>andrew@alpdigital.co.uk</span></div>
          <div className="foot-kv"><span>Mobile</span><span>07786 604 347</span></div>
          <div className="foot-kv"><span>Based</span><span>Hendy, South Wales</span></div>
        </div>
        <div className="foot-col">
          <div className="foot-head">Follow</div>
          <a className="foot-link" href="https://instagram.com/alpdigitalsw" target="_blank" rel="noopener noreferrer">Instagram · @alpdigitalsw</a>
          <a className="foot-link" href="mailto:andrew@alpdigital.co.uk">Email</a>
        </div>
      </div>
      <div className="foot-bot">
        <div>© 2026 ALP Media · Hendy, South Wales</div>
        <div>Part of the ALP Media group — Photography · Digital · Marketplace</div>
      </div>
    </footer>
  );
}

window.SiteNav = SiteNav;
window.SiteFooter = SiteFooter;
window.useScrollReveal = useScrollReveal;
window.Reveal = Reveal;
