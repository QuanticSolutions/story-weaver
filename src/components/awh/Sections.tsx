import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  BOOKS,
  FORMATS,
  GENRE_FILTERS,
  GENRE_TILES,
  PHONE_DISPLAY,
  PHONE_HREF,
  PLATFORMS,
  REVIEWS,
  ROADMAP,
  SERVICES,
  coverSrc,
  openLiveChat,
  type Faq,
} from "./data";
import { useSite } from "./SiteContext";

function reduceMotion() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

/* ---------------- Platforms marquee ---------------- */
export function Platforms({
  title = "We publish your book on every major platform",
}: {
  title?: string;
}) {
  const card = (p: [string, string], dup: boolean, k: number) => (
    <div className="pf-logo" aria-hidden={dup || undefined} key={(dup ? "d" : "o") + k}>
      <img src={p[1]} alt={dup ? "" : p[0]} height={44} decoding="async" />
    </div>
  );
  return (
    <section className="plat" aria-labelledby="pl-h">
      <div className="wrap">
        <div className="plat-head">
          <h2 id="pl-h">{title}</h2>
          <p>eBook, paperback, hardcover and audiobook</p>
        </div>
        <div className="marq">
          <div className="marq-row" style={{ ["--dur" as string]: "38s" }}>
            {PLATFORMS.map((p, i) => card(p, false, i))}
            {PLATFORMS.map((p, i) => card(p, true, i))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Showcase: two rows of 3D books ---------------- */
export function Showcase() {
  const { openBook } = useSite();
  const rows = [
    [1, 3, 5, 7, 9, 11, 13, 15, 17, 19],
    [2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
  ];
  return (
    <section className="sec showcase" aria-labelledby="sc-h">
      <div className="wrap">
        <div className="sc-head">
          <h2 className="h2" id="sc-h">
            Books we've brought to life
          </h2>
          <p className="lede">
            Every cover here was designed, formatted and published by our team. Hover to pause,
            click any book to see the full cover.
          </p>
        </div>
      </div>
      {rows.map((row, r) => (
        <div className="marq sc-marq" key={r}>
          <div
            className={`marq-row sc-row${r === 1 ? " marq-rev" : ""}`}
            style={{ ["--dur" as string]: r === 0 ? "70s" : "80s" }}
          >
            {[false, true].map((dup) =>
              row.map((n) => {
                const b = BOOKS[n - 1];
                return (
                  <button
                    type="button"
                    className="b3d"
                    key={`${dup}-${n}`}
                    tabIndex={dup ? -1 : undefined}
                    aria-hidden={dup || undefined}
                    aria-label={`View full cover of ${b.t}`}
                    onClick={() => openBook(n - 1)}
                  >
                    <span className="b3d-in">
                      <img
                        src={coverSrc(n)}
                        alt={`${b.t} by ${b.a}, book cover designed by American Writers Hub`}
                        width={420}
                        height={630}
                        loading="lazy"
                      />
                    </span>
                  </button>
                );
              }),
            )}
          </div>
        </div>
      ))}
    </section>
  );
}

/* ---------------- Promo video ---------------- */
export function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  return (
    <section className="sec vid" id="video" aria-labelledby="vd-h">
      <div className="wrap">
        <div>
          <h2 className="h2" id="vd-h">
            See how we bring books to life
          </h2>
          <p className="lede">
            A 28-second look at the covers, services and platforms behind every American Writers Hub
            book.
          </p>
          <ul>
            <li>Real covers from our authors</li>
            <li>Ghostwriting, editing, design and publishing under one roof</li>
            <li>Sold on Amazon, Apple Books and 200+ stores</li>
          </ul>
          <a className="btn btn--gold" href="#contact">
            Start your book
          </a>
        </div>
        <div className="player">
          <video
            ref={videoRef}
            preload="metadata"
            playsInline
            poster="/video/awh-promo-poster.jpg"
            width={1280}
            height={720}
            aria-label="American Writers Hub promo video"
            controls={playing}
            onPlay={() => setPlaying(true)}
            onEnded={() => setPlaying(false)}
          >
            <source src="/video/awh-promo.mp4" type="video/mp4" />
          </video>
          <button
            type="button"
            className="play"
            hidden={playing}
            aria-label="Play the American Writers Hub video"
            onClick={() => {
              setPlaying(true);
              videoRef.current?.play().catch(() => {});
            }}
          >
            <span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 4l15 8-15 8z" />
              </svg>
            </span>
            <b>Watch the video · 0:28</b>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Ghostwriting voice ---------------- */
export function VoiceSection() {
  return (
    <section className="sec voice" aria-labelledby="v-h">
      <div className="wrap">
        <div>
          <h2 className="h2" id="v-h">
            A ghostwritten book that sounds like you
          </h2>
          <p className="lede" style={{ marginTop: 16 }}>
            Your writer starts with long conversations, then writes the way you talk. You read every
            chapter, and nothing is final until it feels like yours.
          </p>
          <div className="pillars">
            <div>
              <b>Your voice</b>
              <span>Interviews and voice notes shape every chapter.</span>
            </div>
            <div>
              <b>Genre specialists</b>
              <span>Memoir, business, faith, fiction and children's.</span>
            </div>
            <div>
              <b>Unlimited revisions</b>
              <span>Rewrites until you approve the draft.</span>
            </div>
            <div>
              <b>One project manager</b>
              <span>One person to call from day one to launch.</span>
            </div>
          </div>
        </div>
        <figure className="voice-card" style={{ margin: 0 }}>
          <p className="q">
            "A dedicated project manager, a clear process, and a final book I'm genuinely proud of."
          </p>
          <figcaption className="who">Aisha R., author of Echoes in the Pines</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ---------------- Services tabs ---------------- */
export function ServicesTabs({ flushTop = true }: { flushTop?: boolean }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = SERVICES[active];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    let n = active;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (active + 1) % SERVICES.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      n = (active - 1 + SERVICES.length) % SERVICES.length;
    else return;
    e.preventDefault();
    setActive(n);
    tabRefs.current[n]?.focus();
  };

  return (
    <section
      className="sec"
      id="services"
      aria-labelledby="s-h"
      style={flushTop ? { paddingTop: 0 } : undefined}
    >
      <div className="wrap">
        <div className="head">
          <h2 className="h2" id="s-h">
            Book publishing services for every stage
          </h2>
          <p className="lede">Pick one service or the full package. Everything is done in-house.</p>
        </div>
        <div className="tabs">
          <div className="tablist" role="tablist" aria-label="Services" onKeyDown={onKey}>
            {SERVICES.map((svc, i) => (
              <button
                key={svc.n}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                className="tab"
                role="tab"
                id={`tab${i}`}
                aria-controls="panel"
                aria-selected={i === active}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
              >
                {svc.n}
                <span aria-hidden="true">›</span>
              </button>
            ))}
          </div>
          <div
            className="panel"
            role="tabpanel"
            id="panel"
            tabIndex={0}
            aria-labelledby={`tab${active}`}
          >
            <div>
              <h3>{s.n}</h3>
              <p>{s.d}</p>
              <ul>
                {s.l.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <div className="ctas">
                <a className="btn btn--navy" href="#contact">
                  Start your book
                </a>
                <button type="button" className="btn btn--ghost" onClick={openLiveChat}>
                  Ask a question
                </button>
              </div>
            </div>
            <div className="art">
              <span className="cover">
                <img src={coverSrc(s.b)} alt="" width={420} height={630} loading="lazy" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- "Ready to publish" band ---------------- */
export function CtaBand({ tone = "navy", text }: { tone?: "navy" | "red"; text: string }) {
  return (
    <section className={`cta-band ${tone}`} aria-label="Ready to publish your own work">
      <div className="wrap">
        <div>
          <h2>Ready to publish your own work?</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <a className="btn btn--white" href={PHONE_HREF}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
            </svg>
            Call {PHONE_DISPLAY}
          </a>
          <button type="button" className="btn btn--outline-w" onClick={openLiveChat}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 12a8 8 0 0 1-11.8 7L3 21l2-6A8 8 0 1 1 21 12z" />
            </svg>
            Chat with us
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Portfolio bookshelf ---------------- */
export function Bookshelf({ title = "The American Writers Hub bookshelf" }: { title?: string }) {
  const { genre, setGenre, openBook, lightboxOpen } = useSite();
  const trackRef = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState({ w: 25, x: 0 });
  const paused = useRef(false);
  const list = BOOKS.filter((b) => genre === "All" || b.g === genre);

  const update = useCallback(() => {
    const t = trackRef.current;
    if (!t) return;
    const sw = t.scrollWidth || 1;
    const frac = Math.min(1, t.clientWidth / sw);
    setBar({ w: frac * 100, x: (t.scrollLeft / sw / frac) * 100 });
  }, []);

  const step = () => {
    const t = trackRef.current;
    const s = t?.querySelector<HTMLElement>(".slide");
    if (!t || !s) return 300;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    const w = s.getBoundingClientRect().width;
    const per = Math.max(1, Math.floor((t.clientWidth + gap) / (w + gap)));
    return per * (w + gap);
  };

  const go = useCallback((d: number) => {
    const t = trackRef.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    let x = t.scrollLeft + d * step();
    if (d > 0 && t.scrollLeft >= max - 4) x = 0;
    if (d < 0 && t.scrollLeft <= 4) x = max;
    t.scrollTo({ left: x, behavior: reduceMotion() ? "auto" : "smooth" });
  }, []);

  // reset position when the filter changes
  useEffect(() => {
    if (trackRef.current) trackRef.current.scrollLeft = 0;
    update();
  }, [genre, update]);

  useEffect(() => {
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  // gentle autoplay: pauses on hover, focus, open lightbox, hidden tab, or reduced motion
  useEffect(() => {
    if (reduceMotion()) return;
    const id = setInterval(() => {
      if (!paused.current && !document.hidden && !lightboxOpen) go(1);
    }, 4000);
    return () => clearInterval(id);
  }, [go, lightboxOpen]);

  return (
    <section
      className="sec shelf-sec"
      id="portfolio"
      aria-labelledby="p-h"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <div className="wrap">
        <div className="head">
          <h2 className="h2" id="p-h">
            {title}
          </h2>
          <p className="lede">
            Real covers we designed and published for our authors. Tap any book to see the full wrap
            with back cover and spine.
          </p>
        </div>
        <div className="pf-row">
          <div className="chips" role="group" aria-label="Filter covers by genre">
            {GENRE_FILTERS.map((g) => (
              <button
                type="button"
                key={g}
                className="chip"
                aria-pressed={g === genre}
                onClick={() => setGenre(g)}
              >
                {g}{" "}
                <span className="chip-n">
                  {g === "All" ? BOOKS.length : BOOKS.filter((b) => b.g === g).length}
                </span>
              </button>
            ))}
          </div>
          <div className="s-arrows">
            <button
              type="button"
              className="s-btn"
              aria-label="Previous covers"
              onClick={() => go(-1)}
            >
              <svg viewBox="0 0 24 24">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button type="button" className="s-btn" aria-label="Next covers" onClick={() => go(1)}>
              <svg viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
        <div className="shelf">
          <ul
            className="track"
            ref={trackRef}
            tabIndex={0}
            aria-label="Book cover portfolio, use arrow keys to scroll"
            onScroll={update}
            onPointerDown={() => (paused.current = true)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                go(1);
              }
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                go(-1);
              }
            }}
          >
            {list.map((b, k) => {
              const i = BOOKS.indexOf(b);
              return (
                <li className="slide" key={b.img}>
                  <button
                    type="button"
                    className="slide-btn"
                    aria-label={`View full cover of ${b.t}`}
                    onClick={() => openBook(i)}
                  >
                    <img
                      src={b.img}
                      alt={`${b.t} by ${b.a}, ${b.g} book cover designed by American Writers Hub`}
                      width={420}
                      height={630}
                      loading={k < 6 ? "eager" : "lazy"}
                      decoding="async"
                    />
                    <span className="slide-zoom" aria-hidden="true">
                      View full cover
                    </span>
                  </button>
                  <div className="slide-cap">
                    <b>{b.t}</b>
                    <span>{b.a}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="s-meta">
          <div className="s-rail" aria-hidden="true">
            <div
              className="s-bar"
              style={{ width: `${bar.w}%`, transform: `translateX(${bar.x}%)` }}
            />
          </div>
          <span className="s-count">
            {list.length} {list.length === 1 ? "book" : "books"}
          </span>
        </div>
        <div className="shelf-foot">
          <span>Cover design, illustration, formatting and publishing by our in-house team.</span>
          <a className="btn btn--navy" href="#contact">
            Get a quote for your book
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Roadmap ---------------- */
export function Roadmap({
  title = "A simple roadmap from idea to published book",
}: {
  title?: string;
}) {
  return (
    <section className="sec" id="process" aria-labelledby="r-h">
      <div className="wrap">
        <div className="head">
          <h2 className="h2" id="r-h">
            {title}
          </h2>
        </div>
        <ol className="road">
          {ROADMAP.map((r, i) => (
            <li key={r.h}>
              <span className="n">{i + 1}</span>
              <h3>{r.h}</h3>
              <p>{r.p}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Genres ---------------- */
export function Genres() {
  const { setGenre } = useSite();
  return (
    <section className="sec" aria-labelledby="g-h">
      <div className="wrap">
        <div className="head">
          <h2 className="h2" id="g-h">
            Genres we publish
          </h2>
          <p className="lede">
            Every tile shows a real book from our catalog. Whatever you write, we have published it
            before.
          </p>
        </div>
        <div className="genres">
          {GENRE_TILES.map((g) => (
            <a
              key={g.name}
              className={`genre ${g.tint}`}
              href="#portfolio"
              onClick={() => setGenre(g.filter)}
            >
              <img
                src={`/img/genres/${g.img}.webp`}
                alt={`${g.featured} book cover by American Writers Hub, ${g.name} genre`}
                width={720}
                height={480}
                loading="lazy"
              />
              <span className="g-txt">
                <b>{g.name}</b>
                <span>{g.sub}</span>
                <small>Featured: {g.featured}</small>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Reviews ---------------- */
export function Reviews({ flushTop = true }: { flushTop?: boolean }) {
  return (
    <section className="sec" aria-labelledby="t-h" style={flushTop ? { paddingTop: 0 } : undefined}>
      <div className="wrap">
        <div className="head">
          <h2 className="h2" id="t-h">
            What our authors say
          </h2>
        </div>
        <div className="reviews">
          {REVIEWS.map((r) => (
            <figure className="rev" key={r.name}>
              <span className="stars" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
              <blockquote>{r.q}</blockquote>
              <figcaption>
                <i aria-hidden="true">{r.name[0]}</i>
                <span>
                  <b>{r.name}</b>
                  {r.book}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function FaqSection({ items }: { items: Faq[] }) {
  return (
    <section className="sec" id="faq" aria-labelledby="f-h">
      <div className="wrap faq faq-list">
        <div className="head">
          <h2 className="h2" id="f-h">
            Frequently asked questions
          </h2>
        </div>
        {items.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Formats (Get Published page) ---------------- */
export function Formats() {
  return (
    <section className="sec" aria-labelledby="fm-h">
      <div className="wrap">
        <div className="head">
          <h2 className="h2" id="fm-h">
            Every format your readers want
          </h2>
          <p className="lede">Production-ready files that meet each platform's requirements.</p>
        </div>
        <div className="cards">
          {FORMATS.map((f) => (
            <div className="card" key={f.h}>
              <h3>{f.h}</h3>
              <ul>
                {f.l.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Stats strip ---------------- */
export function Stats() {
  return (
    <section className="stats-band" aria-label="American Writers Hub in numbers">
      <div className="wrap stats">
        <div>
          <b>1,200+</b>
          <span>Books published</span>
        </div>
        <div>
          <b>200+</b>
          <span>Global platforms</span>
        </div>
        <div>
          <b>100%</b>
          <span>Rights and royalties kept by you</span>
        </div>
        <div>
          <b>24 hrs</b>
          <span>To get your fixed quote</span>
        </div>
      </div>
    </section>
  );
}
