import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { BOOKS } from "./data";

type SiteCtx = {
  /** Genre currently shown on the bookshelf ("All" or a genre name). */
  genre: string;
  setGenre: (g: string) => void;
  /** Open the full-cover lightbox for BOOKS[i]. */
  openBook: (i: number) => void;
  lightboxOpen: boolean;
};

const Ctx = createContext<SiteCtx | null>(null);

export function useSite() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSite must be used inside <SiteProvider>");
  return v;
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [genre, setGenre] = useState("All");
  const [current, setCurrent] = useState<number | null>(null);

  const openBook = useCallback((i: number) => setCurrent(i), []);
  const value = useMemo(
    () => ({ genre, setGenre, openBook, lightboxOpen: current !== null }),
    [genre, openBook, current],
  );

  return (
    <Ctx.Provider value={value}>
      {children}
      <Lightbox current={current} genre={genre} onChange={setCurrent} />
    </Ctx.Provider>
  );
}

function Lightbox({
  current,
  genre,
  onChange,
}: {
  current: number | null;
  genre: string;
  onChange: (i: number | null) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const list = useMemo(() => BOOKS.filter((b) => genre === "All" || b.g === genre), [genre]);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (current !== null && !dlg.open) {
      try {
        dlg.showModal();
      } catch {
        dlg.setAttribute("open", "");
      }
    } else if (current === null && dlg.open) {
      dlg.close();
    }
  }, [current]);

  const move = (d: number) => {
    if (current === null) return;
    const items = list.includes(BOOKS[current]) ? list : BOOKS;
    const pos = items.indexOf(BOOKS[current]);
    onChange(BOOKS.indexOf(items[(pos + d + items.length) % items.length]));
  };

  const b = current !== null ? BOOKS[current] : null;

  return (
    <dialog
      ref={ref}
      className="lb"
      aria-label="Full book cover"
      onClose={() => onChange(null)}
      onClick={(e) => {
        if (e.target === ref.current) onChange(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <button type="button" className="lb-close" onClick={() => onChange(null)}>
        Close ✕
      </button>
      {b && (
        <div className="lb-inner">
          <img
            className="lb-img"
            src={b.wrap}
            alt={`Full cover wrap of ${b.t} by ${b.a}: back cover, spine and front cover`}
            width={1200}
            height={847}
          />
          <div className="lb-bar">
            <div>
              <h3>{b.t}</h3>
              <p>
                {b.a} · {b.g}
              </p>
            </div>
            <div className="lb-actions">
              <button
                type="button"
                className="s-btn"
                aria-label="Previous book"
                onClick={() => move(-1)}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button
                type="button"
                className="s-btn"
                aria-label="Next book"
                onClick={() => move(1)}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
              <a className="btn btn--gold" href="#contact" onClick={() => onChange(null)}>
                Get a cover like this
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
