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
  title: "AI app development for web & mobile products",
  description:
    "AI app development for web apps, customer portals, internal tools and cross-platform mobile apps. React, Next.js, React Native, Postgres and a production mindset. Web apps from US$4,900; mobile apps from US$6,900.",
  alternates: { canonical: "/services/app-development/" },
};

const faqs: Faq[] = [
  {
    q: "How much does it cost to build an app?",
    a: "A focused web app or internal tool starts at US$4,900. A cross-platform mobile app starts at US$6,900. The final quote depends on the number of user journeys, roles and permissions, integrations, payments and how much design or data work is needed. We scope one valuable slice first instead of quoting the whole universe.",
  },
  {
    q: "Should we build a native app or a web app?",
    a: "If the job works in a browser and adoption matters more than app-store presence, a responsive web app is usually faster and cheaper to validate. If people need offline access, device features or an app-store presence, React Native gives you iOS and Android from one codebase. We will recommend the cheaper path to the same outcome.",
  },
  {
    q: "Can you take over an existing codebase?",
    a: "Often, yes. We start with a short architecture and code review, then propose a bounded piece of work. If the codebase is the main risk, we will say what a minimal cleanup would cost before adding new features on top of it.",
  },
  {
    q: "Do you use React Native for mobile apps?",
    a: "Yes, usually with Expo. It gives a single TypeScript codebase for iOS and Android, native-like navigation and access to device APIs. If a feature genuinely needs native modules or a fully native app, we will say so before quoting.",
  },
  {
    q: "How do you handle security and data?",
    a: "We agree on the data model, roles and permissions before building. We use established auth providers or proven libraries, least-privilege access, encryption in transit, secure secrets, audit logs for sensitive actions and backups. If your industry needs a higher bar, we scope that explicitly rather than claiming compliance we cannot prove.",
  },
  {
    q: "What happens after launch?",
    a: "The build includes a handover: code, environment notes, architecture overview, runbook and a walkthrough. You get 14 days of post-launch support on fixed-scope builds. Our Care & evolution plan starts at US$300/month for monitoring, fixes and improvements.",
  },
];

export default function AppDevelopmentPage() {
  const path = "/services/app-development/";
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "Web and mobile app development",
            description:
              "Focused web apps, customer portals, internal tools and cross-platform mobile apps built with React, Next.js, React Native, Node/Python and Postgres.",
            path,
            serviceType: "App development",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: "App development", path },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Service 02 / App development"
        title={<>Apps that feel simple <em>because the hard work is hidden.</em></>}
        lede={
          <p>
            Wiwana builds web apps, customer portals, internal tools and cross-platform
            mobile apps for real workflows — designed around one job, shipped in weeks,
            and built to survive the first hundred real users.
          </p>
        }
        crumbs={[{ name: "Services", href: "/services/" }, { name: "App development" }]}
        meta={["Web apps from US$4,900", "Mobile apps from US$6,900", "React · Next.js · React Native"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">Focused first release</p>
            <p className="offer-mini-price">from $4.9k</p>
            <p>
              <strong>One real user journey.</strong>
              We scope one valuable slice, put it in front of users, and learn before
              committing to the whole roadmap. <Link href="/pricing/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>See pricing →</Link>
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">What matters</p>
            <h2 className="content-aside-title">An app is a promise about someone’s workday.</h2>
            <p>
              If it is slow, confusing or hard to trust, people go back to the spreadsheet.
              The job is not to ship features; it is to make the new way easier than the old way.
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              The best first app release is narrow: one type of user, one core job, one
              clear outcome. Everything else is a distraction until that loop works.
            </p>
            <p>
              We start by naming the user and the job. Then we map the shortest path from
              intent to outcome, including the exceptions that make real operations messy.
              The first version is small, but it is a real product — not a clickable
              façade that falls apart when data arrives.
            </p>
            <h3>What we build</h3>
            <ul>
              <li><strong>Customer portals.</strong> A clear place to submit, track and receive work without another email thread.</li>
              <li><strong>Internal tools.</strong> Approval flows, scheduling, inventory, claims, dashboards and back-office operations that fit how your team actually works.</li>
              <li><strong>SaaS products.</strong> Authentication, billing, roles, onboarding and the core workflow — enough to put in front of paying users.</li>
              <li><strong>Cross-platform mobile apps.</strong> Field operations, member experiences and tools that need to be in someone’s pocket on iOS and Android.</li>
              <li><strong>AI features that earn their place.</strong> Search, classification, drafting or an assistant inside a workflow. For deeper agents we bring in our sister practice <a href="https://greenfde.com/">GreenFDE</a>.</li>
            </ul>
            <div className="callout">
              <span className="callout-label">When not to build an app</span>
              <p>
                If a form, a better spreadsheet or a tool you already pay for solves 80%
                of the job, use it. An app is worth building when a specific workflow is
                frequent, valuable and genuinely badly served.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Engineering choices</p>
            <h2 className="content-aside-title">Boring stack. Fewer surprises.</h2>
            <p>
              These are defaults chosen for maintainability and speed. We can work with
              your stack when you have one, and leave you something your next developer
              can understand.
            </p>
          </aside>
          <div className="content-body">
            <div className="two-col" style={{ gap: "15px" }}>
              <div className="panel">
                <p className="panel-kicker">Interface</p>
                <h3 className="panel-title">React · Next.js · React Native</h3>
                <p>Server-rendered where discoverability matters, static where it is simpler and client-side only where interaction requires it. One language across web and mobile.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Backend</p>
                <h3 className="panel-title">Node · Python · Postgres</h3>
                <p>APIs, background jobs, webhooks and data pipelines. Postgres is the source of truth for most products. Use proven providers for auth, payments and email rather than rebuilding them.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Production hygiene</p>
                <h3 className="panel-title">Permissions, logs, backups</h3>
                <p>Role-based access from day one, audit logs for consequential actions, error tracking, backups and a rollback path. A demo ignores these; a product cannot.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">Delivery</p>
                <h3 className="panel-title">Vercel · Cloudflare · AWS</h3>
                <p>Preview deployments for review, production monitoring, and a handover that includes environment notes and a runbook. You own the accounts and the repo.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">The path</p>
              <h2 className="section-title">From a clear scope to real users in weeks.</h2>
            </div>
            <p className="section-intro">
              We design the slice, build it in the open and measure the outcome. You see
              working software weekly, not a four-month quiet period.
            </p>
          </div>
          <div className="steps">
            <article className="step">
              <div className="step-top"><span>01</span></div>
              <h3 className="step-title">Scope</h3>
              <p className="step-text">Pick one user and one core journey. List the integrations, permissions and data. Get a written scope and fixed quote in two business days.</p>
              <p className="step-foot">Days 1–3</p>
            </article>
            <article className="step">
              <div className="step-top"><span>02</span></div>
              <h3 className="step-title">Prototype</h3>
              <p className="step-text">A clickable flow and data model. Test the shape with two or three real users before spending weeks building the wrong thing.</p>
              <p className="step-foot">Week 1</p>
            </article>
            <article className="step">
              <div className="step-top"><span>03</span></div>
              <h3 className="step-title">Build</h3>
              <p className="step-text">Weekly demos on a preview link. Real data, real roles, real error states. Bug and feedback lists stay visible with an owner.</p>
              <p className="step-foot">Weeks 2–6</p>
            </article>
            <article className="step">
              <div className="step-top"><span>04</span></div>
              <h3 className="step-title">Launch</h3>
              <p className="step-text">Migration, monitoring, a short runbook and training. We stay close for 14 days to fix what real usage reveals.</p>
              <p className="step-foot">Launch + 14 days</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Practical, before you commit.</h2>
            <p>
              A paragraph about the user and the job is enough to start. We will tell you
              if a smaller first step makes more sense.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Talk about an app <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="app-faq" />
        </div>
      </section>

      <CtaBand
        title="Show us the workflow that still lives in a spreadsheet."
        body="Tell us who uses it, what they do and what breaks today. We will tell you whether a web app, a mobile app or a simpler automation is the right first move."
        subject="App development enquiry"
      />
    </>
  );
}
