import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  ADDRESS_LINE_1,
  ADDRESS_LINE_2,
  EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  LOGO_SRC,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "./data";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/process", label: "Process" },
  { to: "/get-published", label: "Get Published" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <div className="wrap">
        <Link className="logo" to="/" aria-label="American Writers Hub home">
          <img
            className="logo-img"
            src={LOGO_SRC}
            alt="American Writers Hub"
            width={640}
            height={230}
          />
        </Link>
        <nav className="site-nav" aria-label="Main">
          <ul id="nav" className={open ? "open" : undefined}>
            {NAV.map((l) => (
              <li key={l.to}>
                <Link to={l.to} aria-current={pathname === l.to ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="nav-login">
              <Link to="/portal/login">Client login</Link>
            </li>
          </ul>
        </nav>
        <div className="h-actions">
          <a className="phone" href={PHONE_HREF}>
            {PHONE_DISPLAY}
          </a>
          <Link className="login" to="/portal/login">
            Client login
          </Link>
          <a className="btn btn--navy" href="#contact">
            Start your book
          </a>
          <button
            className="menu"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="fg">
          <div>
            <Link className="logo f-logo" to="/" aria-label="American Writers Hub home">
              <img
                src={LOGO_SRC}
                alt="American Writers Hub"
                width={640}
                height={230}
                loading="lazy"
              />
            </Link>
            <p style={{ marginTop: 14, maxWidth: "34ch" }}>
              Writers, editors and designers helping authors publish books readers love.
            </p>
            <p style={{ marginTop: 12 }}>
              <a href={FACEBOOK_URL} rel="noopener" target="_blank">
                Facebook
              </a>{" "}
              ·{" "}
              <a href={INSTAGRAM_URL} rel="noopener" target="_blank">
                Instagram
              </a>
            </p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              <li>
                <Link to="/services">Ghostwriting</Link>
              </li>
              <li>
                <Link to="/services">Editing</Link>
              </li>
              <li>
                <Link to="/services">Cover Design</Link>
              </li>
              <li>
                <Link to="/get-published">Publishing</Link>
              </li>
              <li>
                <Link to="/services">Book Marketing</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li>
                <Link to="/process">Our Process</Link>
              </li>
              <li>
                <Link to="/portfolio">Portfolio</Link>
              </li>
              <li>
                <Link to="/get-published">Get Published</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/portal/login">Client Portal</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <address>
              <span>
                {ADDRESS_LINE_1}
                <br />
                {ADDRESS_LINE_2}
              </span>
              <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </address>
          </div>
        </div>
        <div className="fb">
          <span>© {new Date().getFullYear()} American Writers Hub. All rights reserved.</span>
          <span>
            <a href="https://americanwritershub.com/privacy-policy">Privacy Policy</a> ·{" "}
            <a href="https://americanwritershub.com/terms">Terms</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

export function MobileBar() {
  return (
    <div className="mbar">
      <a className="btn btn--ghost" href={PHONE_HREF}>
        Call us
      </a>
      <a className="btn btn--navy" href="#contact">
        Start your book
      </a>
    </div>
  );
}
