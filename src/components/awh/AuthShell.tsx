import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { LOGO_SRC, coverSrc } from "./data";

/**
 * Sign-in layout shared by the CRM and the client portal,
 * using the website's navy / red / white look.
 */
export function AuthShell({
  badge,
  title,
  subtitle,
  sideTitle,
  sideText,
  covers,
  children,
}: {
  badge: string;
  title: string;
  subtitle: string;
  sideTitle: string;
  sideText: string;
  covers: [number, number, number];
  children: ReactNode;
}) {
  return (
    <div className="awh">
      <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
        <aside className="relative hidden overflow-hidden border-r-4 border-brand-red bg-navy text-white lg:flex lg:flex-col lg:justify-between lg:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full border-2 border-dashed border-white/20" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 size-56 rounded-full bg-white/5" />
          <Link to="/" className="relative inline-flex w-fit rounded-xl bg-white px-3.5 py-2.5">
            <img src={LOGO_SRC} alt="American Writers Hub" className="h-11 w-auto" />
          </Link>
          <div className="relative">
            <h2 className="font-display text-[clamp(2rem,3.2vw,2.9rem)] font-extrabold leading-[1.05] tracking-tight">
              {sideTitle}
            </h2>
            <p className="mt-4 max-w-[46ch] text-white/80">{sideText}</p>
            <div className="mt-10 flex items-end gap-5">
              {covers.map((n, i) => (
                <span
                  key={n}
                  className="cover"
                  style={{
                    width: i === 1 ? 150 : 120,
                    transform: `rotate(${(i - 1) * 6}deg) translateY(${i === 1 ? -14 : 0}px)`,
                  }}
                >
                  <img src={coverSrc(n)} alt="" width={420} height={630} />
                </span>
              ))}
            </div>
          </div>
          <p className="relative text-sm text-white/60">
            © {new Date().getFullYear()} American Writers Hub
          </p>
        </aside>

        <main className="flex items-center justify-center bg-white px-5 py-12">
          <div className="w-full max-w-[420px]">
            <Link to="/" className="mb-8 inline-flex lg:hidden">
              <img src={LOGO_SRC} alt="American Writers Hub" className="h-14 w-auto" />
            </Link>
            <p className="eyebrow">{badge}</p>
            <h1 className="font-display text-[2.4rem] font-extrabold leading-[1.05] tracking-tight text-navy">
              {title}
            </h1>
            <p className="mt-2 text-navy/70">{subtitle}</p>
            <div className="mt-8 rounded-[22px] border border-navy/15 border-t-4 border-t-brand-red bg-white p-6 shadow-[0_30px_60px_-40px_rgba(10,39,69,0.6)] sm:p-8">
              {children}
            </div>
            <p className="mt-6 text-center text-sm text-navy/60">
              <Link
                to="/"
                className="font-semibold text-navy underline-offset-4 hover:text-brand-red hover:underline"
              >
                ← Back to americanwritershub.com
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export const authInputCls =
  "w-full rounded-xl border-[1.5px] border-navy/15 bg-white py-3 pl-10 pr-3 text-sm text-navy placeholder:text-navy/40 focus:border-navy focus:outline-none focus:ring-[3px] focus:ring-navy/15";
export const authLabelCls = "text-sm font-semibold text-navy/75";
export const authButtonCls =
  "flex w-full items-center justify-center gap-2 rounded-full bg-navy py-3.5 text-sm font-semibold text-white transition hover:bg-brand-red disabled:opacity-70";
