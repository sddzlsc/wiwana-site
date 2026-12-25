import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ArrowUpRight, CheckIcon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import type { Faq } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing — websites, apps and MVPs",
  description:
    "Wiwana starting prices: focused websites from US$1,900, web apps and MVPs from US$4,900, cross-platform mobile apps from US$6,900. Fixed scope, written quote, no surprise invoices.",
  alternates: { canonical: "/pricing/" },
};

const faqs: Faq[] = [
  {
    q: "What is included in a starting price?",
    a: "The exact deliverables are written in your proposal. A focused website starting at US$1,900 includes the core pages, design, build, on-page SEO, analytics and launch handover. A web app or MVP starting at US$4,900 includes one core user journey with auth, data and deployment. Integrations, extra roles, extra platforms and copywriting are scoped separately.",
  },
  {
    q: "How do you quote?",
    a: "A 20-minute call, then a short written scope and fixed price within two business days. The quote lists what is included, what is not, what we need from you and when each milestone lands. If the best first step is smaller than what you asked for, we will say so.",
  },
  {
    q: "What is not included?",
    a: "Third-party subscriptions, domains, paid fonts, API usage, advertising spend and native app-store developer accounts are not included. If a project needs paid content, translation, photography or specialist legal review, we flag it before we quote.",
  },
  {
    q: "How does payment work?",
    a: "Projects are typically split into a reservation payment to start and a balance on launch or handover. The split is in your proposal. We invoice in USD; accepted payment methods are confirmed before you pay.",
  },
  {
    q: "How much for changes after scope?",
    a: "The fixed price covers the written scope. If something changes materially, we tell you what it will cost before doing it. Small iterations inside the agreed pages or flows are normal; a new user journey is a new piece of work.",
  },
  {
    q: "Can you help after launch?",
    a: "Yes. Our Care & evolution plan starts at US$300/month for monitoring, small fixes, dependency updates and a monthly improvement session. It is optional. The handover is complete enough for your own team to take over.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing/" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Pricing / fixed scope, in writing"
        title={<>Know what the <em>first release</em> costs.</>}
        lede={
          <p>
            You should not need a sales meeting to learn whether a website starts at
            $500 or $50,000. These are our honest starting points. Your written proposal
            has the exact scope and number.
          </p>
        }
        crumbs={[{ name: "Pricing" }]}
        meta={["Prices in USD", "Fixed scope", "You own the code"]}
      />

      <section className="section" style={{ paddingTop: "clamp(42px, 6vw, 70px)" }}>
        <div className="wrap">
          <div className="price-grid">
            <div className="price-card">
              <div className="price-card-top"><span>Website</span><span>2–4 weeks</span></div>
              <h2 className="price-card-title">Focused website</h2>
              <p className="price-card-tagline">A credible site that explains the offer and turns visitors into conversations.</p>
              <p className="price-amount"><span>from US$</span>1,900</p>
              <p className="price-unit">Fixed scope · launch handover</p>
              <ul className="price-list">
                <li>Up to 5–7 core pages</li>
                <li>Structure, copy direction and design</li>
                <li>Next.js build + technical SEO/GEO</li>
                <li>Analytics and launch checklist</li>
              </ul>
              <Link className="btn btn-outline" href="/services/website-development/">Website details</Link>
            </div>
            <div className="price-card price-card--featured">
              <div className="price-card-top"><span>Most requested</span><span>4–8 weeks</span></div>
              <h2 className="price-card-title">Web app / MVP</h2>
              <p className="price-card-tagline">One core user journey with real auth, data and the polish to put in front of users.</p>
              <p className="price-amount"><span>from US$</span>4,900</p>
              <p className="price-unit">Fixed scope · 14-day launch support</p>
              <ul className="price-list">
                <li>One core end-to-end user journey</li>
                <li>Design and production-quality build</li>
                <li>Auth, data, deployment and analytics</li>
                <li>Handover with runbook and training</li>
              </ul>
              <Link className="btn btn-outline" href="/services/app-development/">App details</Link>
            </div>
            <div className="price-card">
              <div className="price-card-top"><span>Mobile</span><span>6–10 weeks</span></div>
              <h2 className="price-card-title">Cross-platform app</h2>
              <p className="price-card-tagline">One iOS and Android app from a single TypeScript codebase.</p>
              <p className="price-amount"><span>from US$</span>6,900</p>
              <p className="price-unit">React Native · Expo · handover</p>
              <ul className="price-list">
                <li>One focused mobile journey</li>
                <li>iOS and Android from one codebase</li>
                <li>Push, auth and needed integrations</li>
                <li>Store-submission support and handover</li>
              </ul>
              <Link className="btn btn-outline" href="/services/app-development/">Mobile details</Link>
            </div>
          </div>

          <div className="table-wrap" style={{ marginTop: "42px" }}>
            <table>
              <thead>
                <tr><th>Other scope</th><th>From</th><th>Typical shape</th><th>Notes</th></tr>
              </thead>
              <tbody>
                <tr><td>Landing page build</td><td>US$900</td><td>1 page, 1–2 weeks</td><td>When a campaign needs a clear, fast destination</td></tr>
                <tr><td>Website refresh</td><td>US$1,400</td><td>2–3 weeks</td><td>Keep the URLs that rank; improve message, design and speed</td></tr>
                <tr><td>Care &amp; evolution</td><td>US$300/month</td><td>Monthly</td><td>Monitoring, small fixes, updates and an improvement session</td></tr>
              </tbody>
            </table>
          </div>
          <p className="table-note">
            Starting prices only. Your proposal states the exact scope, inclusions,
            exclusions and price. Timelines depend on feedback and content readiness.
          </p>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap two-col">
          <div>
            <p className="eyebrow">Why our quotes are fixed</p>
            <h2 className="section-title">A number you can plan around.</h2>
            <p className="section-intro" style={{ marginTop: "22px", maxWidth: "440px" }}>
              Surprise invoices destroy trust. We invest in scoping up front so the
              number you approve is the number you pay for the agreed work.
            </p>
          </div>
          <ul className="check-list" style={{ marginTop: "12px" }}>
            <li><CheckIcon /><span>Written scope, deliverables, assumptions and exclusions</span></li>
            <li><CheckIcon /><span>Weekly working demos — not status reports about work in progress</span></li>
            <li><CheckIcon /><span>Code, environment notes, runbook and training at handover</span></li>
            <li><CheckIcon /><span>14 days of post-launch support on fixed-scope builds</span></li>
            <li><CheckIcon /><span>An honest recommendation when a smaller build is the right answer</span></li>
          </ul>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Pricing, without the dance.</h2>
            <p>
              Need a budget range for a board paper? Use the starting prices here and note
              “to be confirmed after scoping”.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Ask for a fixed quote <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="wiwana-pricing-faq" />
        </div>
      </section>

      <CtaBand
        title="Get a real number for your project."
        body="Send a paragraph about what you want to launch. We will reply within one business day with a first view on scope and a time for a 20-minute fit call."
        subject="Website or app quote"
      />
    </>
  );
}
