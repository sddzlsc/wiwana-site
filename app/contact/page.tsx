import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema } from "@/lib/schema";
import { mailto, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — tell us what you are building",
  description:
    "Tell Wiwana what you want to launch. Email sddzlsc@gmail.com or use the contact page. We reply within one business day.",
  alternates: { canonical: "/contact/" },
};

const brief = [
  "What you want to build: a website, web app, mobile app, MVP or something else.",
  "Who it is for and the job it needs to do.",
  "What exists today, with a link if there is one.",
  "Your deadline and any budget range you have in mind.",
  "The systems it needs to connect to — CRM, payments, existing API, etc.",
];

export default function ContactPage() {
  const emailHref = mailto("Website or app project — a paragraph about what I'm building");
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ])}
      />
      <PageHero
        eyebrow="Contact / start with a paragraph"
        title={<>Tell us what you’re <em>building.</em></>}
        lede={
          <p>
            The fastest way to get a useful answer is to email a paragraph about the
            product, the user and the deadline. We reply within one business day with a
            first view on scope and a sensible next step.
          </p>
        }
        crumbs={[{ name: "Contact" }]}
        meta={["Reply within 1 business day", "US · Canada · UK/EU · Australia", "No deck required"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">Say hello</p>
            <p style={{ margin: "0 0 12px", fontFamily: "var(--serif)", fontSize: "2rem", lineHeight: 1.05, letterSpacing: "-0.03em", fontWeight: 500 }}>
              A paragraph is plenty.
            </p>
            <p>
              <strong>Email</strong>
              <a href={emailHref} style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>{site.email}</a>
            </p>
            <p>
              <strong>Phone</strong>{" "}
              <a href={site.phoneHref} style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>{site.phoneDisplay}</a>
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(42px, 6vw, 70px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">What to send</p>
            <h2 className="content-aside-title">Helpful, not formal.</h2>
            <p>
              You do not need a 20-page brief. These five things are enough for a useful
              reply.
            </p>
          </aside>
          <div className="content-body">
            <ul className="check-list">
              {brief.map((item) => (
                <li key={item}><CheckIcon /><span>{item}</span></li>
              ))}
            </ul>
            <div className="actions" style={{ marginTop: "30px" }}>
              <a className="btn btn-ink btn-large" href={emailHref}>
                Email {site.email} <ArrowUpRight />
              </a>
              <Link className="btn btn-outline btn-large" href="/pricing/">
                See starting prices
              </Link>
            </div>
            <div className="callout" style={{ marginTop: "34px" }}>
              <span className="callout-label">Please don’t send secrets</span>
              <p>
                Do not email passwords, payment details or confidential customer data in
                your first note. We will sign an NDA before getting access to anything
                sensitive.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">What happens next</p>
              <h2 className="section-title">Four short steps, no pressure.</h2>
            </div>
            <p className="section-intro">
              The first call is a fit check. If we are not the right people for the job,
              we will try to point you somewhere better.
            </p>
          </div>
          <div className="steps">
            <article className="step">
              <div className="step-top"><span>01</span></div>
              <h3 className="step-title">We reply.</h3>
              <p className="step-text">Within one business day, a real person reads your note. We may ask two questions or suggest a 20-minute call.</p>
              <p className="step-foot">Usually same day</p>
            </article>
            <article className="step">
              <div className="step-top"><span>02</span></div>
              <h3 className="step-title">Fit call.</h3>
              <p className="step-text">Twenty minutes to understand the user, the job, the constraints and whether we are the right team.</p>
              <p className="step-foot">20 minutes · free</p>
            </article>
            <article className="step">
              <div className="step-top"><span>03</span></div>
              <h3 className="step-title">Written scope.</h3>
              <p className="step-text">If it makes sense, you get a short scope, fixed price, timeline and what we need from you — usually within two business days.</p>
              <p className="step-foot">Fixed quote</p>
            </article>
            <article className="step">
              <div className="step-top"><span>04</span></div>
              <h3 className="step-title">Start small.</h3>
              <p className="step-text">Approve the scope and we book the start date. You see a working clickable flow in the first week.</p>
              <p className="step-foot">Your call</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
