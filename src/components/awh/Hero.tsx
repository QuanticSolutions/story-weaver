import { useEffect, useRef, useState, type ReactNode } from "react";
import { coverSrc } from "./data";

const HOME_SETS = [
  [6, 15, 17],
  [1, 10, 12],
  [3, 4, 16],
  [7, 13, 19],
  [9, 18, 14],
];

function prefersReducedMotion() {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

/** Three floating book covers that flip to a new set every few seconds. */
export function BookFan({ sets = HOME_SETS }: { sets?: number[][] }) {
  const [shown, setShown] = useState<number[]>(sets[0]);
  const [flipping, setFlipping] = useState<boolean[]>([false, false, false]);
  const fanRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || sets.length < 2) return;
    let k = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const id = setInterval(() => {
      if (document.hidden || fanRef.current?.matches(":hover")) return;
      k = (k + 1) % sets.length;
      const next = sets[k];
      [0, 1, 2].forEach((i) => {
        timers.push(
          setTimeout(() => {
            setFlipping((f) => f.map((v, j) => (j === i ? true : v)));
            timers.push(
              setTimeout(() => setShown((s) => s.map((v, j) => (j === i ? next[i] : v))), 430),
            );
            timers.push(
              setTimeout(() => setFlipping((f) => f.map((v, j) => (j === i ? false : v))), 950),
            );
          }, i * 180),
        );
      });
    }, 5200);
    return () => {
      clearInterval(id);
      timers.forEach(clearTimeout);
    };
  }, [sets]);

  return (
    <div className="fan" ref={fanRef} aria-hidden="true">
      <i className="spark s1" />
      <i className="spark s2" />
      <i className="spark s3" />
      {shown.map((n, i) => (
        <div className="bk" key={i}>
          <div className={`bk-in${flipping[i] ? " flip" : ""}`}>
            <span className="cover">
              <img src={coverSrc(n)} alt="" width={420} height={630} loading="eager" />
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HomeHero() {
  return (
    <section className="hero" id="top" aria-labelledby="h1">
      <div className="wrap">
        <div>
          <h1 id="h1">
            Publish your book <em>without the headaches.</em>
          </h1>
          <p className="lede">
            Writers, editors and designers who take your book from a rough idea to a finished copy
            on Amazon, Apple Books and 200+ stores. You tell the story. We handle the rest.
          </p>
          <div className="ctas">
            <a className="btn btn--navy" href="#contact">
              Get a free consultation
            </a>
            <a className="btn btn--ghost" href="#portfolio">
              Browse our bookshelf
            </a>
          </div>
          <div className="assure">
            <span>1,200+ books published</span>
            <span>You keep 100% royalties</span>
            <span>NDA before we start</span>
          </div>
        </div>
        <BookFan />
      </div>
    </section>
  );
}

/** Hero used at the top of inner pages; same layout as the home hero. */
export function PageHero({
  eyebrow,
  title,
  lede,
  sets,
  actions,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  sets: number[][];
  actions?: ReactNode;
}) {
  return (
    <section className="hero hero--page" id="top" aria-labelledby="page-h1">
      <div className="wrap">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 id="page-h1">{title}</h1>
          <p className="lede">{lede}</p>
          <div className="ctas">
            {actions ?? (
              <a className="btn btn--navy" href="#contact">
                Get a free consultation
              </a>
            )}
          </div>
          <div className="assure">
            <span>1,200+ books published</span>
            <span>You keep 100% royalties</span>
            <span>NDA before we start</span>
          </div>
        </div>
        <BookFan sets={sets} />
      </div>
    </section>
  );
}
