import React, { useEffect, useRef, useState } from 'react';

const Icons = {
  mail: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.4c0-3.1-1.65-4.54-3.85-4.54-1.78 0-2.57.98-3.02 1.67V8.5h-3.37c.04.95 0 11.5 0 11.5h3.37v-6.42c0-.34.03-.69.13-.93.27-.69.89-1.4 1.94-1.4 1.37 0 1.92 1.05 1.92 2.59V20h3.38v-6.6Z" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 4h3.2l1.6 4-2 1.3a11 11 0 0 0 5 5l1.3-2 4 1.6V17a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14" />
    </svg>
  ),
};

function Magnetic({ className, label, title, href, external, children, onClick }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.35;
    const y = (e.clientY - r.top - r.height / 2) * 0.35;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => (ref.current.style.transform = '');

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={className}
        aria-label={label}
        title={title || label}
        style={{ textDecoration: 'none', color: 'inherit' }}
        onMouseMove={onMove}
        onMouseLeave={reset}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      ref={ref}
      className={className}
      aria-label={label}
      title={title || label}
      onMouseMove={onMove}
      onMouseLeave={reset}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default function Contact() {
  const [resume, setResume] = useState('idle');
  useEffect(() => {
    if (resume !== 'busy') return;
    const a = setTimeout(() => setResume('done'), 1300);
    const b = setTimeout(() => setResume('idle'), 3800);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [resume]);
  return (
    <div className="ct">
      <span className="mono dim">Contact</span>
      <h2 className="ct-title">
        <span className="ln">
          <span>Let’s build</span>
        </span>
        <span className="ln">
          <span>
            something <em>rare.</em>
          </span>
        </span>
      </h2>
      <div className="ct-row">
        <div className="socials">
          <Magnetic className="soc" label="Email" title="santaghah@gmail.com" href="mailto:santaghah@gmail.com">
            {Icons.mail}
          </Magnetic>
          <Magnetic
            className="soc"
            label="GitHub"
            title="github.com/sudeepbhandari222"
            href="https://github.com/sudeepbhandari222"
            external
          >
            {Icons.github}
          </Magnetic>
          <Magnetic
            className="soc"
            label="LinkedIn"
            title="LinkedIn"
            href="https://www.linkedin.com/in/sudeep-bhandari-77294935b/"
            external
          >
            {Icons.linkedin}
          </Magnetic>
          <Magnetic
            className="soc"
            label="WhatsApp"
            title="WhatsApp: 9761555550"
            href="https://wa.me/9779761555550"
            external
          >
            {Icons.phone}
          </Magnetic>
        </div>
        <Magnetic className={`resume r-${resume}`} label="Résumé" onClick={() => resume === 'idle' && setResume('busy')}>
          <span className="resume-ic">{Icons.arrow}</span>
          <span className="resume-txt">{resume === 'idle' ? 'Résumé' : resume === 'busy' ? 'Preparing' : 'On request'}</span>
          <span className="resume-fill" />
        </Magnetic>
      </div>
      <footer className="foot">
        <span className="mono dim">© 2026 Sudeep Bhandari</span>
        <span className="mono dim">Web Dev · Nepal</span>
      </footer>
    </div>
  );
}
