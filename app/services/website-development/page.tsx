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
  title: "AI website development for B2B & SaaS teams",
  description:
    "AI-native website development for B2B and SaaS teams in the US, Canada, UK/EU and Australia. Strategy, design, Next.js build, technical SEO, GEO and analytics. Focused sites from US$1,900.",
  alternates: { canonical: "/services/website-development/" },
};

const faqs: Faq[] = [
  {
    q: "How much does a B2B website cost?",
    a: "A focused website with us starts at US$1,900. A typical 5–7 page site with positioning, design, a Next.js build, technical SEO and analytics sits near that starting point. More pages, complex product explanations, CMS setup, integrations or copywriting increase the scope. You get a fixed quote in writing before work starts.",
  },
  {
    q: "How long does a website project take?",
    a: "Most focused sites launch in two to four weeks. The biggest variable is not the build; it is how quickly the team makes decisions and supplies useful content. We show a working page early and keep a visible list of what is waiting on each side.",
  },
  {
    q: "Can you redesign our site without losing search rankings?",
    a: "Yes, if we preserve what is earning rankings. We start with a URL and query inventory, keep valuable URLs or redirect them properly, preserve the useful content, and check titles, canonicals and internal links before launch. We do not recommend a redesign if the current site is already doing its job.",
  },
  {
    q: "Do you write the copy?",
    a: "We always shape the page structure and editing direction. We can write from your input and subject-matter interviews, or edit copy your team supplies. We do not invent proof, client names or statistics. The final words should sound like you, not like a generic AI page.",
  },
  {
    q: "What platform do you use?",
    a: "Our default is Next.js with a static or server-rendered build and a headless CMS if your team needs to edit content. If you already use a platform that works for your business, we can integrate with it or improve it. We are not tied to one CMS.",
  },
  {
    q: "Do you provide hosting and ongoing care?",
    a: "We deploy to Vercel or Cloudflare and hand over the accounts and code. Our Care & evolution plan starts at US$300/month for monitoring, small changes and improvements. You are not required to keep us; the handover is designed so your team can take over.",
  },
];

export default function WebsiteDevelopmentPage() {
  const path = "/services/website-development/";
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: "AI-native website development",
            description:
              "Strategy, design and development of focused B2B and SaaS websites with technical SEO, GEO and analytics. Next.js, headless CMS and fixed-scope delivery.",
            path,
            serviceType: "Website development",
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services/" },
            { name: "Website development", path },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Service 01 / Website development"
        title={<>A website that works as hard as <em>your best salesperson.</em></>}
        lede={
          <p>
            We design and build AI-native marketing and product websites for B2B and
            SaaS teams: clear enough to explain the offer, fast enough to keep people
            reading, and structured so search and AI answers can find you.
          </p>
        }
        crumbs={[{ name: "Services", href: "/services/" }, { name: "Website development" }]}
        meta={["Focused sites from US$1,900", "2–4 weeks typical", "Next.js · headless CMS · Vercel"]}
        aside={
          <div className="offer-mini">
            <p className="offer-mini-label">Focused website</p>
            <p className="offer-mini-price">from $1.9k</p>
            <p>
              <strong>Strategy, design and build.</strong>
              A clear scope and fixed quote after a 20-minute call — usually within
              two business days. <Link href="/contact/" style={{ textDecoration: "underline", textUnderlineOffset: "3px" }}>Tell us about the site →</Link>
            </p>
          </div>
        }
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">The job of the site</p>
            <h2 className="content-aside-title">A website is a product, not a brochure.</h2>
            <p>
              It has users, a job to do and a measurable outcome. That framing changes
              what gets built — and what gets cut.
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              A good B2B website does four jobs: it explains a complex offer in plain
              language, gives the right buyer evidence to believe you, makes the next
              step obvious, and stays findable in search and AI answers.
            </p>
            <p>
              Most sites fail at the first and third jobs. They describe the company, list
              capabilities and end with a contact form. The visitor is left to work out
              whether it applies to them and what happens next. We rebuild the page around
              those two questions.
            </p>
            <h3>What we build</h3>
            <ul>
              <li><strong>B2B and SaaS marketing sites.</strong> A clear home page, service or product pages, proof, pricing direction and a useful contact route.</li>
              <li><strong>AI product launch sites.</strong> Explain what the product does, who it is for and why it is different — without a wall of jargon.</li>
              <li><strong>Landing pages that earn their keep.</strong> One campaign, one audience, one next step. Built for testing, not for decoration.</li>
              <li><strong>Multilingual sites.</strong> Real language versions with proper URLs and hreflang, not a widget that translates under the same URL.</li>
              <li><strong>Content migration and cleanup.</strong> Keep what ranks, rewrite what deserves to, retire what does not.</li>
            </ul>
            <div className="callout callout--lime">
              <span className="callout-label">A narrow opinion</span>
              <p>
                You probably do not need 40 pages. You need five pages that answer the
                buyer’s real questions. We would rather launch a small site that works
                and add pages when the evidence asks for them.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">What is included</p>
            <h2 className="content-aside-title">From blank page to a site you own.</h2>
            <p>
              One small team owns the whole path: message, design, front end, content
              structure and launch. You do not have to coordinate three vendors.
            </p>
          </aside>
          <div className="content-body">
            <div className="two-col" style={{ gap: "15px" }}>
              <div className="panel">
                <p className="panel-kicker">01 / Message & structure</p>
                <h3 className="panel-title">The spine of the site</h3>
                <p>Sitemap, page-by-page job, headline direction, proof you actually have and the one action each page asks for.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">02 / Design</p>
                <h3 className="panel-title">Clear before clever</h3>
                <p>A visual direction you will not want to redesign in six months. Typography, hierarchy and a few moments of personality.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">03 / Build</p>
                <h3 className="panel-title">Fast, accessible pages</h3>
                <p>Next.js, mostly static HTML, responsive layouts, a CMS where it helps, and analytics that match the next-step events that matter.</p>
              </div>
              <div className="panel">
                <p className="panel-kicker">04 / Findability</p>
                <h3 className="panel-title">SEO, GEO and launch</h3>
                <p>Unique titles, canonical URLs, schema, sitemap, robots, llms.txt, a launch checklist and a walkthrough for your team.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">For search and AI</p>
            <h2 className="content-aside-title">Build for the answer, not just the keyword.</h2>
            <p>
              People arrive after reading a Google result, a LinkedIn post or a summary
              written by an AI assistant. All three routes need the same thing: a page
              that is easy to understand and quote.
            </p>
          </aside>
          <div className="content-body">
            <ul className="check-list">
              <li><strong>Server-rendered content.</strong> The page text is in the HTML; crawlers do not need to execute your entire app to understand it.</li>
              <li><strong>One page per question.</strong> A price question and a product question should not share one overloaded page.</li>
              <li><strong>Answer-first intros.</strong> Short paragraphs that define the thing before the sales copy. If a person cannot skim it, an AI cannot quote it cleanly.</li>
              <li><strong>Structured data.</strong> Organization, Service, FAQ and Breadcrumb schema where they accurately describe visible content.</li>
              <li><strong>Original evidence.</strong> Your process, numbers, screenshots and opinions — not the same paragraphs every other agency publishes.</li>
            </ul>
            <p>
              Want a rough number for your project before the call? <Link href="/pricing/">See starting prices</Link> or
              send us a paragraph about the site.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap faq-layout">
          <div className="faq-aside">
            <p className="eyebrow">Questions</p>
            <h2 className="section-title">Before the first call.</h2>
            <p>
              Tell us what the site should do, who should use it and when it needs to be
              live. We will tell you whether we can help and what it should cost.
            </p>
            <p style={{ marginTop: "18px" }}>
              <Link className="text-link" href="/contact/">
                Talk about a website <ArrowUpRight />
              </Link>
            </p>
          </div>
          <FaqList items={faqs} id="website-faq" />
        </div>
      </section>

      <CtaBand
        title="Let’s make the website your best salesperson."
        body="Send the current URL or the new idea. We will reply with a first read on scope, the pages you actually need and a fixed starting price."
        subject="Website development enquiry"
      />
    </>
  );
}
