import type { Metadata } from "next";
import Link from "next/link";
import { BuildCard } from "@/components/build-card";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { faqSchema } from "@/lib/schema";
import { homeFaqs, mailto, services } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Wiwana — AI-native websites, web apps & mobile apps" },
  description:
    "Wiwana designs and ships fast, clear websites, web apps and cross-platform mobile apps for teams in the US, Canada, UK/EU and Australia. Senior engineers, fixed scope, from US$1,900.",
  alternates: { canonical: "/" },
};

const ticker = [
  "Next.js websites",
  "Headless CMS",
  "Web apps & portals",
  "React Native apps",
  "AI features that help",
  "Technical SEO & GEO",
  "Landing pages that convert",
];

const problems = [
  {
    number: "01",
    title: "Looks fine. Converts poorly.",
    text: "Your site explains what you do, but not why anyone should care or what to do next. We rebuild the story around the buyer, the proof and one clear action.",
  },
  {
    number: "02",
    title: "The MVP is almost ready — for six months.",
    text: "A wish list is not a product. We cut scope to one real user journey, ship it, and help you learn from people using it instead of another status meeting.",
  },
  {
    number: "03",
    title: "Works in the demo. Struggles on Monday.",
    text: "Real users bring real data, permissions and failure states. We plan for them from the first screen, so the product is still dependable after launch day.",
  },
];

const steps = [
  {
    n: "01",
    title: "Scope",
    text: "A 20-minute call, then a written scope with pages or screens, integrations, assumptions, timeline and a fixed price within two business days.",
    foot: "Days 1–3",
  },
  {
    n: "02",
    title: "Shape",
    text: "Sitemap or user flow, wireframe and visual direction. You see the structure before we build a full page or screen.",
    foot: "Week 1",
  },
  {
    n: "03",
    title: "Build",
    text: "A weekly working demo on a preview URL. Real content, real interactions, real feedback. No long silence followed by a big reveal.",
    foot: "Weeks 2–6",
  },
  {
    n: "04",
    title: "Launch",
    text: "Analytics, checks, a handover session and the notes your team needs. We stay close for 14 days after launch.",
    foot: "Launch + 14 days",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Websites · Web apps · Mobile apps</p>
            <h1 className="hero-title">
              Websites and apps
              <br />
              that <em>do real work.</em>
            </h1>
            <p className="hero-sub">
              Wiwana designs and ships AI-native marketing sites, web apps and
              cross-platform mobile apps for teams in the US, Canada, UK/EU and
              Australia. Senior engineers. Fixed scope. Production quality.
            </p>
            <div className="hero-actions">
              <a className="btn btn-ink btn-large" href={mailto("Get a fixed website or app quote")}>
                Get a fixed quote <ArrowRight />
              </a>
              <Link className="btn btn-outline btn-large" href="/services/">
                See services
              </Link>
            </div>
            <ul className="hero-meta" aria-label="At a glance">
              <li>US · Canada · UK/EU · Australia</li>
              <li>Websites from US$1,900</li>
              <li>You own the code</li>
            </ul>
          </div>
          <BuildCard />
        </div>

        <div className="cap-strip" aria-label="Capabilities">
          <div className="cap-track" aria-hidden="true">
            <span>{ticker.join(" / ")}</span>
            <span>{ticker.join(" / ")}</span>
          </div>
        </div>
      </section>

      <section className="section section--deep">
        <div className="wrap">
          <p className="eyebrow">The gap between shipped and “nearly done”</p>
          <h2 className="section-title" style={{ maxWidth: "1000px" }}>
            A website should be your hardest-working salesperson.
            <br />
            An app should make one job disappear.
          </h2>
          <div className="problem-grid" style={{ marginTop: "clamp(34px, 5vw, 58px)" }}>
            {problems.map((problem) => (
              <article className="problem-item" key={problem.number}>
                <span className="problem-num">{problem.number} / 03</span>
                <h3 className="problem-title">{problem.title}</h3>
                <p className="problem-text">{problem.text}</p>
              </article>
            ))}
          </div>
          <p className="pull-quote">
            You do not need more <em>presence.</em> You need a <em>product.</em>
          </p>
        </div>
      </section>

      <section className="section" id="services">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we do</p>
              <h2 className="section-title">Three ways to get to launch.</h2>
            </div>
            <p className="section-intro">
              Start with the shape of the job. We will tell you whether you need a
              focused website, a real application, or a smaller test first.
            </p>
          </div>

          <div className="three-col">
            {services.map((service) => (
              <article className="panel" key={service.slug} style={{ display: "flex", flexDirection: "column", gap: "0" }}>
                <p className="panel-kicker">
                  {service.number} / {service.short}
                </p>
                <h3 className="panel-title">{service.name}</h3>
                <p>{service.cardBlurb}</p>
                <ul className="check-list" style={{ marginTop: "17px" }}>
                  {service.cardPoints.map((point) => (
                    <li key={point}>
                      <span aria-hidden="true" style={{ color: "var(--green)", fontFamily: "var(--mono)", fontSize: "0.66rem", paddingTop: "4px" }}>→</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p style={{ marginTop: "auto", paddingTop: "22px", fontFamily: "var(--mono)", fontSize: "0.58rem", lineHeight: "1.5", letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--green)" }}>
                  {service.pricing}
                </p>
                <p style={{ marginTop: "14px" }}>
                  <Link className="text-link" href={`/services/${service.slug}/`}>
                    Explore {service.short.toLowerCase()} <ArrowUpRight />
                  </Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">How we work</p>
              <h2 className="section-title">Scoped in days. Built in the open.</h2>
            </div>
            <p className="section-intro">
              You will always know what is being built, what is blocked and what comes
              next. The first thing you get is a clear scope — not a vague estimate.
            </p>
          </div>
          <div className="steps">
            {steps.map((step) => (
              <article className="step" key={step.n}>
                <div className="step-top"><span>{step.n}</span></div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-text">{step.text}</p>
                <p className="step-foot">{step.foot}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="sprint-band">
            <div className="sprint-band-grid">
              <div>
                <p className="eyebrow eyebrow--light">Fixed-scope pricing</p>
                <h2 className="sprint-band-title">
                  A focused website from <em>US$1,900.</em>
                </h2>
                <p className="sprint-band-copy">
                  Enough to look credible, explain the offer and make the next step
                  obvious. Built on Next.js, fast on mobile, ready for search and AI
                  crawlers. A web app or MVP starts at US$4,900.
                </p>
                <ul className="sprint-list">
                  <li>Up to 5–7 core pages</li>
                  <li>Structure, copy direction and design</li>
                  <li>Technical SEO, schema, sitemap and llms.txt</li>
                  <li>Analytics and a handover session</li>
                </ul>
                <div className="actions">
                  <Link className="btn btn-lime" href="/pricing/">
                    See pricing <ArrowRight />
                  </Link>
                  <a className="btn btn-ghost-light" href={mailto("Website or app quote")}>
                    Get a fixed quote
                  </a>
                </div>
              </div>
              <div className="sprint-price">
                <p className="sprint-price-label">Focused website / fixed scope</p>
                <p className="sprint-price-amount">
                  <span>from US$</span>1,900
                </p>
                <p className="sprint-price-note">
                  Final price depends on pages, integrations and content. You get the
                  number in writing before anything starts.
                </p>
                <Link className="text-link" href="/services/website-development/" style={{ color: "var(--lime)", borderBottom: "0" }}>
                  Website details <ArrowUpRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Built for search and AI answers</p>
            <h2 className="content-aside-title">A site that is easy to find — and easy to quote.</h2>
            <p>
              Google still matters. So does being the source an answer engine trusts
              enough to cite. Both start with clear structure and real information.
            </p>
          </aside>
          <div className="content-body">
            <ul className="check-list">
              <li><span style={{ color: "var(--green)", fontFamily: "var(--mono)", fontSize: "0.66rem", paddingTop: "3px" }}>01</span><span><strong>Server-rendered content.</strong> The whole page exists in HTML before JavaScript runs. Fast for people; readable for crawlers.</span></li>
              <li><span style={{ color: "var(--green)", fontFamily: "var(--mono)", fontSize: "0.66rem", paddingTop: "3px" }}>02</span><span><strong>One page per question.</strong> Services, prices and comparisons each get a clear destination — not one page trying to rank for everything.</span></li>
              <li><span style={{ color: "var(--green)", fontFamily: "var(--mono)", fontSize: "0.66rem", paddingTop: "3px" }}>03</span><span><strong>Answers before the pitch.</strong> Short, factual answers, FAQ and comparison tables make it easy for a person or an LLM to quote you.</span></li>
              <li><span style={{ color: "var(--green)", fontFamily: "var(--mono)", fontSize: "0.66rem", paddingTop: "3px" }}>04</span><span><strong>Machine-readable structure.</strong> Schema, canonical URLs, sitemap, robots and <code>llms.txt</code> are part of the build, not a plugin added later.</span></li>
            </ul>
            <div className="callout">
              <span className="callout-label">What we will not do</span>
              <p>
                We will not promise a #1 ranking, publish thin city pages, or stuff AI
                keywords into every paragraph. Search rewards being genuinely useful;
                shortcuts get expensive.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Before you ask</p>
            <h2 className="section-title">The questions buyers ask first.</h2>
            <p>
              Still unsure what you need? Send a paragraph about the product, the users
              and the deadline. We will reply with a sensible next step.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Start a conversation <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <CtaBand subject="Website or app project" />
    </>
  );
}
