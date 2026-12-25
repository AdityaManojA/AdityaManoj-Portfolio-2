import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { PROJECTS_DATA, type Project } from '../data';
import ProjectPopup from './ProjectPopup';


// The projects that lead the page, by id, in this order: Hytz, ThreadPath, The Whisky Business,
// Job Kurian, Monkey Business, Pixel Spaces, 29 September Works, Hytz Scheduler, Hytz Hiring, IndZita, Levern, TerraCove, GLIA, ALFRED. The rest follow in data order.
const LEAD = [23, 8, 11, 25, 27, 18, 28, 24, 26, 13, 22, 21, 1, 16];
const rank = (p: Project) => {
  const i = LEAD.indexOf(p.id);
  return i === -1 ? LEAD.length : i;
};

// The handbook entry opened a modal on the old site and has no page of its own here.
// (Array.prototype.sort is stable, so equal ranks keep their data order.)
const PROJECTS = PROJECTS_DATA.filter((p) => !p.isHandbook).sort((a, b) => rank(a) - rank(b));
// The cloud shows real screenshots only, not the vector placeholder graphics.
const CLOUD = PROJECTS.filter((p) => !p.image.endsWith('.svg')).slice(0, 14);
// These wait behind the "More projects" button under the grid.
const MORE = new Set([29, 30]); // Ship or Hold, SEO Ranker

const shortName = (p: Project) => p.title.split(' — ')[0];
const subtitle = (p: Project) => p.title.split(' — ')[1] ?? p.tags.slice(0, 3).join(', ');

// The caption under the cloud spans whatever years the listed projects cover.
const YEARS = PROJECTS.map((p) => Number(p.year));
const CAPTION = `Selected work, ${Math.min(...YEARS)} to ${Math.max(...YEARS)}`;

// Screenshots are served as the WebP copies that scripts/optimize-images.sh writes to
// ProjectImages/web: "sm" (480px) for the cloud, full (1920px) for the grid.
const baseName = (path: string) => path.slice(path.lastIndexOf('/') + 1).replace(/\.[^.]+$/, '');

function webImage(path: string, size: 'sm' | 'full') {
  if (path.endsWith('.svg')) return path;
  return `/ProjectImages/web/${encodeURIComponent(baseName(path))}${size === 'sm' ? '-sm' : ''}.webp`;
}

// Sites with a recorded scroll-through (scripts/capture-previews.mjs), keyed by the
// screenshot's file name. The video plays over the screenshot on hover, or on a phone
// while the tile is the one in focus.
const PREVIEWS = new Set(['Hytz', 'Threadpath', 'Whisky', 'Pixel Spaces', 'Indzita', 'SBAFA', 'CsvtoJson']);
// Browsers keep these files for a week under the same name. Raise this number whenever the
// previews are re-recorded or re-encoded, so every visitor fetches the new ones.
const PREVIEW_VERSION = 4;
const previewVideo = (path: string) =>
  PREVIEWS.has(baseName(path)) ? `/ProjectImages/previews/${encodeURIComponent(baseName(path))}.mp4?v=${PREVIEW_VERSION}` : null;

// The same sites recorded as a phone sees them (capture-previews.mjs --phone). Phones get
// these, in a taller tile, so the project's own mobile layout is what is shown.
const PHONE_CAPTURES = new Set(['Threadpath', 'Whisky', 'Pixel Spaces', 'Indzita', 'SBAFA', 'CsvtoJson']);
const hasPhoneCapture = (p: Project) => PHONE_CAPTURES.has(baseName(p.image));
const phoneImage = (path: string) => `/ProjectImages/web/${encodeURIComponent(baseName(path))}-m.webp`;
const phoneVideo = (path: string) => `/ProjectImages/previews/${encodeURIComponent(baseName(path))}-m.mp4?v=${PREVIEW_VERSION}`;
const PHONE_WIDTH = '(max-width: 720px)';
const onPhone = () => window.matchMedia(PHONE_WIDTH).matches;

// The list has a rhythm: client work is shown large, the small utilities share a row.
const CLIENT_WORK = new Set([23, 8, 11, 18, 25, 27, 28]); // Hytz, ThreadPath, The Whisky Business, Pixel Spaces, Job Kurian, Monkey Business, 29 September Works
const UTILITIES = new Set([12, 2, 5]); // Prompt-Ops, Retro QR Crafter, CSV to JSON
const tileClass = (p: Project) =>
  ['tile', CLIENT_WORK.has(p.id) && 'big', UTILITIES.has(p.id) && 'small', hasPhoneCapture(p) && 'tall'].filter(Boolean).join(' ');

function playPreview(tile: Element) {
  const video = tile.querySelector('video');
  if (!video) return;
  // The file is only fetched the first time its tile is played: the phone recording on a
  // phone, the desktop one elsewhere.
  const source = (onPhone() && video.dataset.srcPhone) || video.dataset.src;
  if (!video.getAttribute('src') && source) video.src = source;
  video.play().catch(() => {
    // Autoplay was refused (for example in a low-power mode); the screenshot stays.
  });
}

function stopPreview(tile: Element) {
  const video = tile.querySelector('video');
  if (!video) return;
  video.pause();
  tile.classList.remove('playing');
  if (video.readyState > 0) video.currentTime = 0;
}

/** Pulses a tile once, as soon as the smooth scroll has brought it into view. */
function pulseWhenVisible(tile: HTMLElement) {
  let fired = false;
  const fire = () => {
    if (fired) return;
    fired = true;
    observer.disconnect();
    tile.classList.remove('pulse');
    void tile.offsetWidth; // restart the animation if the same tile is picked twice
    tile.classList.add('pulse');
    tile.addEventListener('animationend', () => tile.classList.remove('pulse'), { once: true });
  };
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) window.setTimeout(fire, 140);
    },
    { threshold: 0.75 },
  );
  observer.observe(tile);
  // A tile taller than the viewport never reaches the threshold; pulse anyway.
  window.setTimeout(fire, 1600);
}

export default function ProjectsView({ onContact }: { onContact: () => void }) {
  const hero = useRef<HTMLDivElement>(null);
  const cloud = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const moreGrid = useRef<HTMLDivElement>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const caption = useRef<HTMLParagraphElement>(null);
  const dragged = useRef(0);
  const [open, setOpen] = useState<Project | null>(null);
  // The last project opened stays rendered while the popup closes, so it does not go blank.
  const [shown, setShown] = useState<Project | null>(null);

  // The popup takes a history entry, so the phone's back button closes it instead of
  // leaving the page.
  const openPopup = (p: Project) => {
    setShown(p);
    setOpen(p);
    window.history.pushState({ popup: p.id }, '');
  };
  // Next or previous project without leaving the popup; the list wraps around.
  const stepPopup = useCallback((direction: 1 | -1) => {
    setOpen((current) => {
      if (!current) return current;
      const next = PROJECTS[(PROJECTS.indexOf(current) + direction + PROJECTS.length) % PROJECTS.length];
      setShown(next);
      window.history.replaceState({ popup: next.id }, '');
      return next;
    });
  }, []);
  const closePopup = useCallback(() => {
    if (window.history.state?.popup) window.history.back();
    else setOpen(null);
  }, []);
  useEffect(() => {
    const onPop = () => setOpen(null);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // A plain click or tap opens the popup; a modified click still opens the site in a new tab.
  const onTile = (e: MouseEvent, p: Project) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    openPopup(p);
  };

  // The spinning cloud.
  useEffect(() => {
    const heroEl = hero.current;
    const cloudEl = cloud.current;
    if (!heroEl || !cloudEl) return;

    const cards = Array.from(cloudEl.children) as HTMLElement[];
    // Fibonacci sphere: an even spread of points for any number of cards.
    const points = cards.map((_, i) => {
      const y = 1 - (2 * (i + 0.5)) / cards.length;
      const r = Math.sqrt(1 - y * y);
      const theta = i * 2.399963;
      return { x: r * Math.cos(theta), y, z: r * Math.sin(theta) };
    });

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const drift = still ? 0 : 0.003;
    let rotation = 0;
    let velocity = drift;
    let tilt = 0.3;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastScroll = window.scrollY;
    let gatherStart = 0; // time the cards started flying in; 0 = still waiting on the loader
    let raf = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dragged.current = 0;
    };
    const onUp = () => {
      dragging = false;
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - lastX;
        // Movement in either direction makes this a drag, so it does not end as a tap.
        dragged.current += Math.abs(dx) + Math.abs(e.clientY - lastY);
        velocity = dx * 0.004;
        lastX = e.clientX;
        lastY = e.clientY;
      }
      const r = heroEl.getBoundingClientRect();
      tilt = 0.3 + ((e.clientY - r.top) / r.height - 0.5) * 0.4;
    };
    // Scrolling gives the cloud a push, so it reacts to the thumb on a phone too.
    const onScroll = () => {
      const dy = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      if (!still && raf) velocity += Math.max(-0.02, Math.min(0.02, dy * 0.0002));
    };
    heroEl.addEventListener('pointerdown', onDown);
    heroEl.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('scroll', onScroll, { passive: true });

    const draw = () => {
      rotation += velocity;
      if (!dragging) velocity += (drift - velocity) * 0.03;
      const width = heroEl.clientWidth;
      const height = heroEl.clientHeight;
      const narrow = width < 720;
      const cardW = cards[0]?.offsetWidth ?? 160;
      const cardH = cards[0]?.offsetHeight ?? 100;
      // The cloud's centre (see .cd in site.css) and the space kept clear around it: the
      // nav above, the caption below, and a small margin at each side.
      const centreY = height * (narrow ? 0.45 : 0.5);
      const clearTop = narrow ? 66 : 52;
      const clearBottom = narrow ? 88 : 62;
      // On a phone the cloud is taller than it is wide, to use the portrait screen. Both
      // radii are capped so that no card leaves the screen or slides under the nav.
      const radiusX = Math.max(40, Math.min(narrow ? width * 0.36 : Math.min(width * 0.34, 360), width / 2 - cardW / 2 - 8));
      const radiusY = Math.max(
        40,
        Math.min(height * (narrow ? 0.33 : 0.3), 220, centreY - clearTop - cardH / 2, height - clearBottom - centreY - cardH / 2),
      );
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);
      const cr = Math.cos(rotation);
      const sr = Math.sin(rotation);

      // The gather: cards wait off-screen until the page loader has cleared, then fly in
      // to their places one after another. It is the second half of the loader.
      const now = performance.now();
      if (gatherStart === 0 && !document.documentElement.classList.contains('loader-active')) gatherStart = now;
      const reach = Math.max(width, height) * 0.95;

      cards.forEach((card, i) => {
        const p = points[i];
        const x = p.x * cr + p.z * sr;
        const zr = -p.x * sr + p.z * cr;
        const y = p.y * ct - zr * st;
        const z = p.y * st + zr * ct;
        const depth = (z + 1) / 2;
        const t = gatherStart === 0 ? 0 : Math.min(1, Math.max(0, (now - gatherStart - i * 45) / 800));
        const g = still ? 1 : 1 - Math.pow(1 - t, 3);
        const from = i * 2.4 + 1; // each card's own direction of approach
        const px = Math.cos(from) * reach * (1 - g) + x * radiusX * g;
        const py = Math.sin(from) * reach * (1 - g) + y * radiusY * g;
        card.style.opacity = g === 0 ? '0' : '1';
        card.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) scale(${(0.6 + 0.65 * depth).toFixed(3)})`;
        card.style.zIndex = String(Math.round(depth * 40));
        card.style.filter = `brightness(${(0.45 + 0.55 * depth).toFixed(2)})`;
      });
      raf = requestAnimationFrame(draw);
    };
    // Drawing stops while the cloud is scrolled out of sight, to spare the battery.
    const onScreen = new IntersectionObserver((entries) => {
      cancelAnimationFrame(raf);
      raf = entries[entries.length - 1].isIntersecting ? requestAnimationFrame(draw) : 0;
    });
    onScreen.observe(heroEl);

    return () => {
      onScreen.disconnect();
      cancelAnimationFrame(raf);
      heroEl.removeEventListener('pointerdown', onDown);
      heroEl.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Grid tiles rise in as they are scrolled to, and the one nearest the middle of the
  // screen is marked "focus" (on a phone the others are dimmed, see site.css).
  useEffect(() => {
    const gridEl = grid.current;
    if (!gridEl) return;
    // The tiles behind "More projects" are not displayed, so they only reveal once it is opened.
    const tiles = [...gridEl.children, ...(moreGrid.current?.children ?? [])];

    // Previews are skipped for visitors who asked for less motion or less data.
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const previews =
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !connection?.saveData;
    const canHover = window.matchMedia('(hover: hover)').matches;

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('in');
          reveal.unobserve(entry.target);
        }
      },
      // No bottom inset: the sliver of the first row that peeks in under the cloud
      // has to be visible straight away.
      { rootMargin: '0px' },
    );
    const focus = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('focus', entry.isIntersecting);
          // With no hover, the focused tile is the one that plays.
          if (previews && !canHover) (entry.isIntersecting ? playPreview : stopPreview)(entry.target);
        }
      },
      { rootMargin: '-42% 0px -42% 0px' },
    );
    const cleanups: (() => void)[] = [];
    for (const tile of tiles) {
      reveal.observe(tile);
      focus.observe(tile);
      const video = tile.querySelector('video');
      if (!video) continue;
      // Fade the video in only once frames are actually arriving.
      const onPlaying = () => tile.classList.add('playing');
      video.addEventListener('playing', onPlaying);
      cleanups.push(() => video.removeEventListener('playing', onPlaying));
      if (previews && canHover) {
        const enter = () => playPreview(tile);
        const leave = () => stopPreview(tile);
        tile.addEventListener('pointerenter', enter);
        tile.addEventListener('pointerleave', leave);
        cleanups.push(() => {
          tile.removeEventListener('pointerenter', enter);
          tile.removeEventListener('pointerleave', leave);
        });
      }
    }
    return () => {
      reveal.disconnect();
      focus.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const setCaption = (text: string) => {
    if (caption.current) caption.current.textContent = text;
  };

  const jumpTo = (p: Project, card: HTMLElement) => {
    // A drag that ends on a card is a spin, not a selection.
    if (dragged.current > 5) return;
    const tile = document.getElementById(`project-${p.id}`);
    if (!tile) return;
    // The card lights up first, so the tap is seen to land before the page moves.
    card.classList.add('hit');
    window.setTimeout(() => card.classList.remove('hit'), 650);
    navigator.vibrate?.(8);
    tile.classList.add('in');
    window.setTimeout(() => {
      tile.scrollIntoView({ behavior: 'smooth', block: 'center' });
      pulseWhenVisible(tile);
    }, 180);
  };

  // On a phone the popup shows the phone capture too, where there is one.
  const popupPhone = !!shown && hasPhoneCapture(shown) && onPhone();

  const renderTile = (p: Project, i: number) => {
    const video = previewVideo(p.image);
    const body = (
      <>
        <div className="im">
          <picture>
            {hasPhoneCapture(p) && <source media={PHONE_WIDTH} srcSet={phoneImage(p.image)} />}
            <img
              src={webImage(p.image, 'full')}
              alt={`${shortName(p)} — ${subtitle(p)} built by Aditya Manoj`}
              loading={i < 2 ? 'eager' : 'lazy'}
              fetchPriority={i === 0 ? 'high' : undefined}
              decoding="async"
            />
          </picture>
          {video && (
            <video
              data-src={video}
              data-src-phone={hasPhoneCapture(p) ? phoneVideo(p.image) : undefined}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
            />
          )}
        </div>
        <div className="tile-cap">
          <div>
            <h2>{shortName(p)}</h2>
            <p className="sf">{subtitle(p)}</p>
          </div>
          <span className="mu yr">
            {p.year}
            <span className="go" aria-hidden="true"> +</span>
          </span>
        </div>
      </>
    );
    // Every tile opens the popup. One with a live site stays a real link underneath,
    // for crawlers and for opening in a new tab.
    return p.link ? (
      <a
        key={p.id}
        id={`project-${p.id}`}
        className={tileClass(p)}
        href={p.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-haspopup="dialog"
        onClick={(e) => onTile(e, p)}
      >
        {body}
      </a>
    ) : (
      <button key={p.id} id={`project-${p.id}`} type="button" className={tileClass(p)} aria-haspopup="dialog" onClick={(e) => onTile(e, p)}>
        {body}
      </button>
    );
  };

  return (
    <main>
      <div className="hero" ref={hero}>
        {/* On a touch screen a drag that starts here, or on a card, spins the cloud and never
            scrolls the page. The strip under it (the caption) still scrolls as usual. */}
        <div className="hero-pad" />
        {/* The cloud repeats the project list below it, so it is hidden from assistive tech
            and skipped by the Tab key: keyboard users go straight from the nav to the list. */}
        <div ref={cloud} aria-hidden="true">
          {CLOUD.map((p) => (
            <button
              key={p.id}
              type="button"
              tabIndex={-1}
              className="cd"
              aria-label={`Jump to ${shortName(p)}`}
              style={{ backgroundImage: `url("${p.id === 23 ? '/ProjectImages/web/Hytz-logo-sm.webp' : webImage(p.image, 'sm')}")` }}
              onPointerEnter={() => setCaption(`${shortName(p)}, ${p.year}`)}
              onPointerLeave={() => setCaption(CAPTION)}
              onFocus={() => setCaption(`${shortName(p)}, ${p.year}`)}
              onBlur={() => setCaption(CAPTION)}
              onClick={(e) => jumpTo(p, e.currentTarget)}
            />
          ))}
        </div>
        <p className="hero-cap sf" ref={caption}>
          {CAPTION}
        </p>
        <p className="hero-hint mu">
          <span className="for-mouse">Drag to spin, select a card to jump to it</span>
          <span className="for-touch">Swipe to spin, tap a card</span>
        </p>
      </div>

      <h1 className="lead sf">
        I build custom websites, CRM &amp; CMS systems that work as hard as the business behind them.
      </h1>
      <p className="lead-sub mu">
        Aditya Manoj &middot; Web, Custom CRM &amp; Tailored CMS Developer in Thrissur &amp; Kochi, Kerala &middot; Direct-to-developer pricing
      </p>

      <div className="grid" ref={grid}>
        {PROJECTS.filter((p) => !MORE.has(p.id)).map(renderTile)}
      </div>
      <div className="more-b">
        <button type="button" className="faq-b" aria-expanded={moreOpen} aria-controls="more-projects" onClick={() => setMoreOpen((o) => !o)}>
          <span aria-hidden="true">{moreOpen ? '–' : '+'}</span> {moreOpen ? 'Fewer projects' : 'More projects'}
        </button>
      </div>
      <div className="grid" id="more-projects" ref={moreGrid} hidden={!moreOpen}>
        {PROJECTS.filter((p) => MORE.has(p.id)).map((p) => renderTile(p, PROJECTS.indexOf(p)))}
      </div>

      <section className="seo-band" aria-label="Services in Thrissur and Kochi">
        <h2 className="k mu">Custom Software &amp; Web Development &middot; Thrissur, Kochi &amp; Worldwide</h2>
        <div className="seo-grid">
          <article className="seo-card">
            <h3 className="sf">Custom Websites &amp; E-Commerce</h3>
            <p className="mu">
              Bespoke React, Next.js, and 3D websites engineered for sub-second load times and top Google search rankings across Thrissur, Kochi, and global markets.
            </p>
          </article>
          <article className="seo-card">
            <h3 className="sf">Custom &amp; Personalised CRM</h3>
            <p className="mu">
              Tailor-made lead pipelines, customer loyalty portals, and member databases built around your exact operations with zero recurring per-seat SaaS fees.
            </p>
          </article>
          <article className="seo-card">
            <h3 className="sf">Tailored CMS &amp; Direct Pricing</h3>
            <p className="mu">
              Lightweight Content Management Systems with 100% source code ownership, delivered at the best available direct-to-developer price without agency markups.
            </p>
          </article>
        </div>
      </section>

      {/* The list ends under the thumb on a phone, so the next step is right there. */}
      <div className="end">
        <p className="avail">Taking projects from December</p>
        <p className="sf">Have a project to build?</p>
        <a
          className="cta"
          href="/contact"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onContact();
          }}
        >
          Get in touch
        </a>
        <footer className="foot mu">
          <span>Aditya Manoj &middot; Thrissur &amp; Kochi, Kerala, India</span>
          <nav aria-label="Footer">
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
            <a href="/privacy">Privacy</a>
            <a href="/llms.txt">llms.txt</a>
          </nav>
        </footer>
      </div>

      <ProjectPopup
        project={open}
        name={shown ? shortName(shown) : ''}
        subtitle={shown ? subtitle(shown) : ''}
        image={shown ? (popupPhone ? phoneImage(shown.image) : webImage(shown.image, 'full')) : ''}
        moreImages={(shown?.moreImages ?? []).map((src) => webImage(src, 'full'))}
        video={open ? (popupPhone ? phoneVideo(open.image) : previewVideo(open.image)) : null}
        tall={popupPhone}
        position={shown ? `${PROJECTS.indexOf(shown) + 1} / ${PROJECTS.length}` : ''}
        onClose={closePopup}
        onStep={stepPopup}
      />
    </main>
  );
}
