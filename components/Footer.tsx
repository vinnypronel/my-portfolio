import Link from "next/link";
import { site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";
import { Reveal } from "./Reveal";
import { FeaturedProjectCarousel } from "./FeaturedProjectCarousel";

const footerLinks = [
  { label: "Work", href: "/projects" },
  { label: "Research", href: "/research" },
  { label: "About", href: "/about" },
  { label: "Timeline", href: "/timeline" },
  { label: "Hobbies", href: "/hobbies" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

/** Full-bleed CTA band on the inverted ink clip, then the link columns. */
export function Footer() {
  return (
    <footer data-site-footer className="relative isolate mt-32 overflow-hidden border-t border-line bg-void">
      <div className="container-site pt-28 pb-10 sm:pt-40">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-16">
          <Reveal>
            <p className="eyebrow">What&rsquo;s next</p>
            <h2 className="display-xl mt-6 max-w-[13ch] font-semibold">
              Looking for someone who ships?
            </h2>
            <p className="prose-measure mt-8">
              Graduating <span className="ink-mono">May 2027</span>, then a one-year{" "}
              <span className="ink-code">MS</span>. Open to{" "}
              <span className="ink-serif">summer 2027 internships</span> and{" "}
              <span className="ink-strong">new grad software roles</span>.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn btn-primary">
                Get in touch
              </Link>
              <a href={`mailto:${site.email}`} className="footer-link font-mono text-sm">
                {site.email}
              </a>
            </div>
          </Reveal>

          <Reveal className="min-w-0">
            <FeaturedProjectCarousel />
          </Reveal>
        </div>

        <div className="mt-28 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-sm text-fg">
              {site.brand}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-fg-soft">
              <span className="ink-code">CS</span> senior at{" "}
              <span className="ink-navy">{site.school}</span>.{" "}
              <span className="ink-strong">Five production client sites</span>,{" "}
              <span className="ink-serif">two conference presentations</span>, and a
              one-person web studio in New Jersey.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2.5 lg:col-span-3">
            <p className="eyebrow">Explore</p>
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="footer-link w-fit text-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <p className="eyebrow">Elsewhere</p>
            <SocialLinks />
            <a
              href={site.resumePath}
              download={site.resumeDownloadName}
              className="footer-link mt-1 w-fit text-sm"
            >
              Download resume
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.08em] text-fg-faint uppercase">
          <p>
            © {new Date().getFullYear()} {site.fullName} · {site.location}
          </p>
          <p>Designed and built from scratch</p>
        </div>
      </div>
    </footer>
  );
}
