import { useState, type CSSProperties } from 'react';
import { FAQ } from '../data/faq';

const EMAIL = 'aditya.dev.org@gmail.com';
const PHONE = '+919947527296';
// Opens a chat with this number in WhatsApp (the number without the plus sign).
const WHATSAPP = `https://wa.me/${PHONE.slice(1)}`;
// Label, what is shown, where it goes.
const SOCIAL = [
  ['GitHub', 'github.com/AdityaManojA', 'https://github.com/AdityaManojA'],
  ['Instagram', '@xo.adityaaa.dev', 'https://www.instagram.com/xo.adityaaa.dev/'],
  ['X', '@Adityathedev', 'https://x.com/Adityathedev'],
];

/** Position in the entrance sequence, read by the CSS as --i. */
const order = (i: number) => ({ '--i': i }) as CSSProperties;

function CopyButton({ value }: { value: string }) {
  const [label, setLabel] = useState('Copy');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setLabel('Copied');
      navigator.vibrate?.(8);
    } catch {
      setLabel('Press Ctrl+C');
    }
    window.setTimeout(() => setLabel('Copy'), 1600);
  };

  return (
    <button type="button" onClick={copy}>
      {label}
    </button>
  );
}

/** A quiet button that opens the common questions underneath it. */
function Faq() {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq">
      <button type="button" className="faq-b" aria-expanded={open} aria-controls="faq-list" onClick={() => setOpen(!open)}>
        FAQ <span aria-hidden="true">{open ? '–' : '+'}</span>
      </button>
      <div id="faq-list" className="faq-l" hidden={!open}>
        {FAQ.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p className="mu">{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export default function ContactView() {
  return (
    <main>
      {/* No swarm here. The headline rises out of a mask line by line, then each row is
          drawn in from the left. --i sets the order. */}
      <section className="sec contact">
        <p className="k mu">Contact</p>
        <h1 className="sf display">
          <span className="ln" style={order(0)}>
            <span>Have a project </span>
          </span>
          <span className="ln" style={order(1)}>
            <span>to build?</span>
          </span>
        </h1>
        <p className="avail">Taking projects from December</p>
        <div className="crows">
          <div className="crow" style={order(0)}>
            <span className="mu">Email</span>
            <a className="sf" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <CopyButton value={EMAIL} />
          </div>
          <div className="crow" style={order(1)}>
            <span className="mu">Phone</span>
            <a className="sf" href={`tel:${PHONE}`}>
              +91 99475 27296
            </a>
            <a className="open" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
          {SOCIAL.map(([label, shown, url], i) => (
            <div className="crow" style={order(i + 2)} key={label}>
              <span className="mu">{label}</span>
              <a className="sf" href={url} target="_blank" rel="noopener noreferrer">
                {shown}
              </a>
              <a className="open" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${label}`}>
                Open
              </a>
            </div>
          ))}
        </div>
        <Faq />
        <footer className="where mu">
          Based in Thrissur &amp; Kochi, Kerala, India &middot; Direct-developer pricing for custom websites, CRM &amp; CMS &middot;{' '}
          <a href="/">Projects</a> &middot; <a href="/about">About</a> &middot; <a href="/privacy">Privacy</a>
        </footer>
      </section>
    </main>
  );
}
