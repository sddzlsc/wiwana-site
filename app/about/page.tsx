import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Wiwana",
  description:
    "Wiwana is a small senior product studio for AI-native websites, web apps and mobile apps, serving teams in the US, Canada, UK/EU and Australia.",
  alternates: { canonical: "/about/" },
};

const beliefs = [
  ["01", "Ship the smallest real thing.", "A working slice in front of real users beats a six-month plan about what we might build."],
  ["02", "The user does not care about our stack.", "Technology is a means to speed, trust and maintainability. The experience is what the user remembers."],
  ["03", "Handover is part of the build.", "You get the code, the notes and the account. If you need us forever to change a headline, we did not finish the job."],
  ["04", "Say the useful thing.", "If a smaller scope, another tool or someone else is the better answer, say so early. It saves everyone a wasted quarter."],
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about/" },
        ])}
      />
      <PageHero
        eyebrow="About / a small studio with a bias to launch"
        title={<>We are the people who <em>finish the thing.</em></>}
        lede={
          <p>
            Wiwana is a senior product studio for websites, web apps and cross-platform
            mobile apps. Small enough that the people who scope the work build it.
            Structured enough to launch without drama.
          </p>
        }
        crumbs={[{ name: "About" }]}
        meta={["US · Canada · UK/EU · Australia", "Senior engineers", "One accountable builder"]}
      />

      <section className="section" style={{ paddingTop: "clamp(44px, 6vw, 76px)" }}>
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Why Wiwana</p>
            <h2 className="content-aside-title">Too many projects stop at “almost”.</h2>
            <p>
              We started Wiwana because good ideas get lost in scope debates, unfinished
              designs and codebases nobody wants to touch. Shipping is a habit, not a
              final phase.
            </p>
          </aside>
          <div className="content-body">
            <p className="lead-answer">
              We help founders and product teams turn a clear idea into a fast, credible
              website or a real app — with fixed scope, weekly visible progress and a
              handover you can build on.
            </p>
            <p>
              Our team works from China (UTC+8) with clients in the US, Canada, the UK,
              Europe and Australia. We overlap working hours for calls and demos, write
              in clear English and keep decisions in writing.
            </p>
            <p>
              We are deliberately small. You do not get a sales team handing you to a
              junior delivery team. The person who scopes your project stays close
              through build and launch. We also work alongside two specialised sister
              practices: <a href="https://greenfde.com/">GreenFDE</a> for AI agents and
              forward-deployed engineering, and <a href="https://shunwoit.com/">Shunwo</a>{" "}
              for WeChat Mini Programs and China-market launches.
            </p>
            <p>
              We are not the right team if you need a 200-person programme, a pure
              staff-augmentation contract or the lowest possible hourly rate. If you need
              a focused product built properly, we should talk.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we believe</p>
              <h2 className="section-title">Four rules we keep coming back to.</h2>
            </div>
            <p className="section-intro">
              They shape what we scope, how we build and when we tell you to stop.
            </p>
          </div>
          <div className="two-col" style={{ gap: "15px" }}>
            {beliefs.map(([n, title, text]) => (
              <div className="panel" key={n} style={{ padding: "28px 30px" }}>
                <p className="panel-kicker">{n} / Belief</p>
                <h3 className="panel-title">{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">Get in touch</p>
            <h2 className="content-aside-title">Start with the job to be done.</h2>
            <p>
              We read every email ourselves. A paragraph is enough to begin; no formal
              brief or deck required.
            </p>
          </aside>
          <div className="content-body">
            <p>
              Email <a href={`mailto:${site.email}`}>{site.email}</a> or use the{" "}
              <Link href="/contact/">contact page</Link>. We reply within one business
              day. If you are not sure whether you need a site, an app or a smaller first
              step, say so; that is a useful place to start.
            </p>
            <p>
              For AI agents and forward-deployed engineering, visit{" "}
              <a href="https://greenfde.com/">greenfde.com</a>. For WeChat and China-market
              software, visit <a href="https://shunwoit.com/">shunwoit.com</a>.
            </p>
          </div>
        </div>
      </section>

      <CtaBand subject="About Wiwana — hello" />
    </>
  );
}
