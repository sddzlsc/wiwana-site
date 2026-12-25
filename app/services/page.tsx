import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { breadcrumbSchema } from "@/lib/schema";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — websites, apps and MVPs",
  description:
    "Wiwana builds AI-native websites from US$1,900, web apps and MVPs from US$4,900, and cross-platform mobile apps from US$6,900. Senior engineers, fixed scope.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services/" },
        ])}
      />
      <PageHero
        eyebrow="Capabilities"
        title={<>Websites, apps and MVPs — <em>built around the job.</em></>}
        lede={
          <p>
            Start with what the user needs to do. We will help you choose the smallest
            build that proves something real, then make it fast, clear and durable.
          </p>
        }
        crumbs={[{ name: "Services" }]}
        meta={["Fixed-scope quote in 48 hours", "Senior engineers", "You own the code"]}
      />

      <section className="section" style={{ paddingTop: "0" }}>
        <div className="wrap">
          <div className="service-index">
            {services.map((service) => (
              <Link className="service-index-row" href={`/services/${service.slug}/`} key={service.slug}>
                <span className="service-index-num">{service.number}</span>
                <h2 className="service-index-title">{service.name}</h2>
                <div>
                  <p className="service-index-blurb">{service.cardBlurb}</p>
                  <p className="service-index-price">{service.pricing}</p>
                </div>
                <span className="service-index-arrow"><ArrowUpRight /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--rule">
        <div className="wrap content-grid">
          <aside className="content-aside">
            <p className="eyebrow">How to choose</p>
            <h2 className="content-aside-title">What kind of thing do you actually need?</h2>
            <p>
              The answer is often smaller than the idea in your head. These are the
              questions we ask before we quote.
            </p>
          </aside>
          <div className="content-body">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>You need…</th><th>Usually the right shape</th><th>Typical first step</th></tr>
                </thead>
                <tbody>
                  <tr><td>A credible presence that wins enquiries</td><td>A focused website</td><td>2–4 weeks; from US$1,900</td></tr>
                  <tr><td>People to log in and do a job</td><td>A web app or portal</td><td>4–8 weeks; from US$4,900</td></tr>
                  <tr><td>An iOS/Android product to test</td><td>A cross-platform mobile app</td><td>Scope first; from US$6,900</td></tr>
                  <tr><td>Proof that a new product is worth building</td><td>An MVP around one user journey</td><td>4–6 weeks; from US$4,900</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Need something none of these describe? <Link href="/contact/">Tell us the job</Link> and
              we will tell you whether we are the right team.
            </p>
          </div>
        </div>
      </section>

      <CtaBand subject="Services enquiry" />
    </>
  );
}
