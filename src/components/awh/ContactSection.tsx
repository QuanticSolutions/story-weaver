import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitWebsiteLead } from "@/lib/leads.functions";
import { ADDRESS_LINE_1, EMAIL, PHONE_DISPLAY, SERVICE_OPTIONS } from "./data";

type Status = { kind: "idle" | "sending" | "ok" | "error"; text?: string };

export function ContactSection({
  title = "Turn your manuscript into a finished book",
  lede = "Tell us where your book is today. A publishing consultant replies within 24 hours with a plan and a fixed quote.",
  headingLevel = "h2",
}: {
  title?: string;
  lede?: string;
  headingLevel?: "h1" | "h2";
}) {
  const send = useServerFn(submitWebsiteLead);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const Heading = headingLevel;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    if (!name || !/\S+@\S+\.\S+/.test(email)) {
      setStatus({ kind: "error", text: "Add your name and a valid email so we can reply." });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      await send({
        data: {
          name,
          email,
          phone: String(fd.get("phone") || "").trim(),
          services: [String(fd.get("service") || "Full publishing package")],
          message: String(fd.get("message") || "").trim(),
          source: "Website Form",
          website: String(fd.get("website") || ""),
        },
      });
      form.reset();
      setStatus({
        kind: "ok",
        text: "Thanks. Your request is in, and a consultant will reply within 24 hours.",
      });
    } catch {
      setStatus({
        kind: "error",
        text: `Something went wrong sending your request. Please try again or call ${PHONE_DISPLAY}.`,
      });
    }
  };

  return (
    <section className="sec contact" id="contact" aria-labelledby="c-h">
      <div className="wrap">
        <div>
          <Heading className="h2" id="c-h">
            {title}
          </Heading>
          <p className="lede">{lede}</p>
          <ul>
            <li>{ADDRESS_LINE_1}, Denver, CO 80203</li>
            <li>{PHONE_DISPLAY}</li>
            <li>{EMAIL}</li>
          </ul>
        </div>
        <form className="cf" noValidate onSubmit={onSubmit}>
          <span id="get-published" style={{ position: "relative", top: -110 }} />
          <div className="two">
            <div className="f">
              <label htmlFor="b-name">Full name</label>
              <input id="b-name" name="name" autoComplete="name" required />
            </div>
            <div className="f">
              <label htmlFor="b-phone">Phone</label>
              <input id="b-phone" name="phone" type="tel" autoComplete="tel" />
            </div>
          </div>
          <div className="f">
            <label htmlFor="b-email">Email</label>
            <input id="b-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="f">
            <label htmlFor="b-svc">What do you need?</label>
            <select id="b-svc" name="service" defaultValue={SERVICE_OPTIONS[0]}>
              {SERVICE_OPTIONS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div className="f">
            <label htmlFor="b-msg">About your book</label>
            <textarea id="b-msg" name="message" placeholder="Genre, word count, deadline" />
          </div>
          {/* honeypot for bots, hidden from people and screen readers */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hp"
          />
          <button className="btn btn--navy" type="submit" disabled={status.kind === "sending"}>
            {status.kind === "sending" ? "Sending…" : "Get my free book plan"}
          </button>
          <p className="small">100% confidential. You keep all rights and royalties.</p>
          {(status.kind === "ok" || status.kind === "error") && (
            <p className={`ok${status.kind === "error" ? " err" : ""}`} role="status">
              {status.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
