import Link from "next/link";
import { mailto, services, site } from "@/lib/site";
import { ArrowUpRight, LogoMark } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand brand--light" href="/" aria-label="Wiwana home">
              <LogoMark className="brand-mark" />
              <span className="brand-word">Wiwana</span>
            </Link>
            <p className="footer-line">
              Websites and apps that do real work. We help teams turn a product idea
              into something fast, clear and ready for its first real users.
            </p>
            <p className="footer-fine">
              Working globally from UTC+8.
              <br />
              US · Canada · UK/EU · Australia
              <br />
              English
            </p>
            <p className="footer-sister">
              Sister practices:{" "}
              <a href="https://greenfde.com/">GreenFDE — AI agents &amp; FDE</a>
              {" · "}
              <a href="https://shunwoit.com/">Shunwo — WeChat &amp; China</a>
            </p>
          </div>

          <div className="footer-col">
            <p className="footer-label">Capabilities</p>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}/`}>{service.short}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-label">Explore</p>
            <ul>
              <li><Link href="/services/">Services</Link></li>
              <li><Link href="/pricing/">Pricing</Link></li>
              <li><Link href="/about/">About</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-label">Start a project</p>
            <ul>
              <li><a href={mailto("Website or app project")}>{site.email}</a></li>
              <li><a href={site.phoneHref}>{site.phoneDisplay}</a></li>
              <li><Link href="/contact/">What to tell us</Link></li>
              <li>
                <a href="https://greenfde.com/">Need AI agents or FDEs? <ArrowUpRight /></a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Wiwana. Websites and apps that do real work.</span>
          <span className="footer-legal">
            <button type="button" data-consent-open>Cookie settings</button>
            <Link href="/privacy/">Privacy</Link>
            <Link href="/terms/">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
