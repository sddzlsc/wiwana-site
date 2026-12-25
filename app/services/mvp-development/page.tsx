import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import type { Faq } from "@/lib/site";

export const metadata: Metadata = {
  title: "MVP development for founders & product teams",
  description:
    "MVP development from US$4,900: one core user journey, real design, production-quality code and a launch you can learn from. Senior engineers, fixed scope, 4–6 weeks where scope allows.",
  alternates: { canonical: "/services/mvp-development/" },
};

const faqs: Faq[] = [
  {
    q: "How much does an MVP cost?",
    a: "Our focused MVPs start at US$4,900. That assumes one core user journey, a small set of screens and standard integrations. Add-ons like marketplace mechanics, payments, complex roles or native mobile increase the scope. You get a fixed quote before work begins.",
  },
  {
    q: "How long does an MVP take?",
    a: "Most focused MVPs take four to six weeks after scope is agreed. The main risk is scope creep: adding “just one more feature” every week is how a six-week test becomes a six-month project. We protect the first release with a written scope.",
  },
  {
    q: "What if I don’t know exactly what to build?",
    a: "Then do not start with a build. Start with a short discovery: describe the user, the problem and the riskiest assumption. We can run a paid scoping step or tell you the smallest test that is cheap enough to run without us.",
  },
  {
    q: "Do I need a technical co-founder for this?",
    a: "No. We can own the first build and explain the decisions in plain language. What you do need is a clear idea of the user and a willingness to make decisions quickly. The handover is designed for a non-technical founder with a good technical adviser or agency later.",
  },
  {
    q: "Will the MVP become the real product?",
    a: "It can. We build with production patterns from day one — real auth, real data, tests where they matter — but we do not over-engineer for scale you do not have yet. If the test works, the code is a sound base for the next version.",
  },
  {
    q: "What should an MVP include?",
    a: "One user role, one core journey and just enough supporting screens. Auth, a landing page, basic analytics and the payment or admin piece required to operate. Not a full back-office suite, every integration or three audiences at once.",
  },
];

export default function MvpDevelopmentPage() {
  const path = "/services/mvp-development/";
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "MVP development",
            description:
              "Focused MVP development for founders and product teams: one core user journey, production-quality build, analytics and handover.",
            path,
            serviceType: "MVP development",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: "MVP development", path },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Service 03 / MVP development"
        title={<>An MVP is a test — <em>not a smaller version of everything.</em></>}
        lede={
          <p>
            A focused first release that lets you put one real journey in front of real
            users. We protect the scope, ship the build and give you something you can
            learn from and keep.
          </p>
        }
        crumbs={[{ name: "Services", href: "/services/" }, { name: "MVP development" }]}
        meta={["From US$4,900", "4–6 weeks where scope allows", "One user journey, done properly"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">Focused MVP</p>
            <p className="offer-mini-price">from $4.9k</p>
            <p>
              <strong>One core journey. Real users. Real feedback.</strong>
              No three-month build before anyone can try it.{" "}
              <Link href="/contact/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>Tell us the idea →</Link>
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">The point of an MVP</p>
            <h2 className="content-aside-title">Buy information, not features.</h2>
            <p>
              The goal is not to have an app. It is to find out whether people will use
              it, pay for it or change their behaviour. The build should be the cheapest
              credible way to learn that.
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              A good MVP does one job for one type of user well enough that you can watch
              whether it changes what they do. Everything else is a hypothesis for later.
            </p>
            <p>
              Founders often arrive with a 14-page feature list. We help reduce it to the
              single journey that carries the value: the user arrives, does the thing,
              gets the outcome and comes back or tells someone. Then we design a release
              around that path and defer the rest.
            </p>
            <h3>What a focused MVP includes</h3>
            <ul>
              <li><strong>One core journey.</strong> The shortest path from user intent to useful outcome, including the awkward edge cases.</li>
              <li><strong>Real design.</strong> Enough UI to make the product clear and credible — not a wireframe passed off as launched software.</li>
              <li><strong>Production-quality code.</strong> Auth, data persistence, validation, error handling and a deployment that someone can maintain.</li>
              <li><strong>Just-enough admin.</strong> A simple way for you to see users, support them and manage the content or orders.</li>
              <li><strong>Measurement.</strong> Analytics for the few actions that show whether the core loop is working.</li>
              <li><strong>Handover.</strong> Repo, architecture notes, runbook and a walkthrough; 14 days of post-launch support.</li>
            </ul>
            <div className="callout">
              <span className="callout-label">What it deliberately leaves out</span>
              <p>
                Usually: three extra user types, a full reporting suite, every payment
                provider, native apps, far-future scale planning and features that exist
                because a competitor has them. If one of those is the core test, we
                include it and cut something else.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">A typical scope</p>
            <h2 className="content-aside-title">Small release, real product.</h2>
            <p>
              Every project is different, but most focused MVPs share the same shape. This
              is the conversation we have before quoting.
            </p>
          </aside>
          <div className="content-body">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Area</th><th>Usually included</th><th>Usually deferred</th></tr>
                </thead>
                <tbody>
                  <tr><td>Users</td><td>One main role + simple admin</td><td>Complex org hierarchies and SSO</td></tr>
                  <tr><td>Core flow</td><td>One end-to-end journey</td><td>Secondary workflows and marketplace sides</td></tr>
                  <tr><td>Payments</td><td>One-off payment or subscription if required</td><td>Invoicing, tax engines, multiple currencies</td></tr>
                  <tr><td>Platforms</td><td>Responsive web app</td><td>Native iOS/Android unless mobile is the test</td></tr>
                  <tr><td>Integrations</td><td>Two or three essential tools</td><td>Every CRM, ERP or analytics vendor</td></tr>
                  <tr><td>Launch</td><td>Domain, monitoring, analytics, handover</td><td>Large-scale load optimization and 24/7 ops</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              If a web app is the right first step, see <Link href="/services/app-development/">app development</Link>.
              If what you really need first is a clear way to sell the idea, start with a{" "}
              <Link href="/services/website-development/">focused website</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">The first six weeks</p>
              <h2 className="section-title">Define the bet. Then build the test.</h2>
            </div>
            <p className="section-intro">
              We do not need a 40-page product brief. We need a clear user, a clear job
              and a decision-maker who can give feedback quickly.
            </p>
          </div>
          <div className="steps">
            <article className="step">
              <div className="step-top"><span>01</span></div>
              <h3 className="step-title">Define</h3>
              <p className="step-text">Name the user, the job and the riskiest assumption. Agree what outcome would count as evidence and what we are deliberately not building.</p>
              <p className="step-foot">Week 0</p>
            </article>
            <article className="step">
              <div className="step-top"><span>02</span></div>
              <h3 className="step-title">Shape</h3>
              <p className="step-text">Map the core journey, sketch key screens, choose the data model. A simple clickable flow lets us kill bad ideas before they become code.</p>
              <p className="step-foot">Week 1</p>
            </article>
            <article className="step">
              <div className="step-top"><span>03</span></div>
              <h3 className="step-title">Build</h3>
              <p className="step-text">Weekly demos; feedback in one visible list; real auth and data; focus on finishing the whole loop rather than a pile of half-features.</p>
              <p className="step-foot">Weeks 2–5</p>
            </article>
            <article className="step">
              <div className="step-top"><span>04</span></div>
              <h3 className="step-title">Learn</h3>
              <p className="step-text">Launch to a small group, watch the key actions and talk to users. Then decide: improve, pivot or stop. The code and what you learned are both yours.</p>
              <p className="step-foot">Weeks 5–6 + 14 days</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Before you commit the next six weeks.</h2>
            <p>
              Send the idea in a paragraph — or the messy version. We will tell you if an
              MVP is the right next move or if something cheaper comes first.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Describe the MVP <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="mvp-faq" />
        </div>
      </section>

      <CtaBand
        title="What is the one journey your MVP has to prove?"
        body="Tell us who the user is, what they do today and what you believe will change. We will help you find the smallest build that can test that belief."
        subject="MVP development enquiry"
      />
    </>
  );
}
