import Link from "next/link";
import { mailto, site } from "@/lib/site";
import { ArrowRight } from "@/components/icons";

export function CtaBand({
  title = "Tell us what you’re building.",
  body = "Send a paragraph about the product, the user and the deadline. We’ll reply within one business day with a first view on scope, a starting price and a useful next step — even if that is “you don’t need us for this”.",
  subject = "Website or app project",
  secondaryHref = "/pricing/",
  secondaryLabel = "See pricing",
}: {
  title?: string;
  body?: string;
  subject?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="cta-band">
      <div className="wrap cta-band-inner">
        <p className="eyebrow eyebrow--light">Start a project</p>
        <h2 className="cta-band-title">{title}</h2>
        <p className="cta-band-body">{body}</p>
        <div className="actions">
          <a className="btn btn-lime btn-large" href={mailto(subject)}>
            Email {site.email} <ArrowRight />
          </a>
          <Link className="btn btn-ghost-light btn-large" href={secondaryHref}>
            {secondaryLabel}
          </Link>
        </div>
        <p className="cta-band-fine">
          A paragraph is plenty; no deck required. We work with teams in the US, Canada,
          UK/EU and Australia.
        </p>
      </div>
    </section>
  );
}
