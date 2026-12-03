import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Reveal, RevealLines } from "@/components/Reveal";
import { SocialIcon } from "@/components/SocialLinks";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Vincent Pronel about new grad software roles, summer internships, research collaborations, or a site for your business.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact · Vincent Pronel",
    description:
      "Get in touch with Vincent Pronel about new grad software roles, summer internships, research collaborations, or a site for your business.",
    images: ["/opengraph-image"],
  },
};

export default function ContactPage() {
  return (
    <div className="container-site pt-36 pb-8 sm:pt-44">
      <div className="grid gap-16 lg:grid-cols-12">
        <header className="lg:col-span-5 lg:-mt-10">
          <Reveal immediate>
            <p className="eyebrow">Contact</p>
          </Reveal>
          <RevealLines
            immediate
            delay={0.1}
            as="h1"
            className="display-xl mt-6 font-semibold text-fg"
            lines={["Let's talk", "about the work."]}
          />
          <Reveal immediate delay={0.45}>
            <p className="prose-measure mt-8">
              I&rsquo;m open to{" "}
              <span className="ink-live">
                <span className="ink-live-dot" aria-hidden="true" />
                summer 2027 internships &amp; new grad roles
              </span>
              , as well as <span className="ink-serif">research collaborations</span>. If
              you run a business and need <span className="ink-strong">a site or a booking flow</span>{" "}
              built, that still goes right here too.
            </p>
          </Reveal>

          <Reveal immediate delay={0.55}>
            <dl className="mt-12 flex flex-col gap-6 border-t border-line pt-6">
              <div>
                <dt className="eyebrow">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${site.email}`} className="link-sweep text-fg hover:text-accent">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Elsewhere</dt>
                <dd className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                  <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" className="link-sweep inline-flex items-center gap-2.5 text-fg hover:text-accent">
                    <SocialIcon name="linkedin" /> LinkedIn &#8599;
                  </a>
                  <a href={site.socials.github} target="_blank" rel="noopener noreferrer" className="link-sweep inline-flex items-center gap-2.5 text-fg hover:text-accent">
                    <SocialIcon name="github" /> GitHub &#8599;
                  </a>
                  <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="link-sweep inline-flex items-center gap-2.5 text-fg hover:text-accent">
                    <SocialIcon name="instagram" /> Instagram &#8599;
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Based in</dt>
                <dd className="mt-2 text-fg">{site.location}</dd>
              </div>
            </dl>
          </Reveal>
        </header>

        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal immediate delay={0.4}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </div>
  );
}
