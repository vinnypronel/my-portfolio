import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AboutTimeline, type Milestone } from "@/components/about/AboutTimeline";
import { TiltCard } from "@/components/about/TiltCard";
import { Reveal, RevealLines } from "@/components/Reveal";
import { SkillsGrid } from "@/components/SkillsGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Vincent",
  description:
    "Vincent Pronel is a first-generation computer science senior at Kean University building production software, researching HCI and data, and working with paying clients.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Vincent · Vincent Pronel",
    description:
      "First generation, learning by building. From a wrong major to production software, paying clients, and conference presentations.",
    images: ["/opengraph-image"],
  },
};

const roles = [
  {
    title: `Founder, ${site.studio}`,
    dates: "Jan 2026 – present",
    logo: "/about/headshot.jpg",
    organization: "Vincent Pronel",
    detail:
      "Design, build, and maintenance of production sites and booking platforms for New Jersey businesses",
  },
  {
    title: "Researcher, IUSE Scholars Academy",
    dates: "May 2026 – present",
    logo: "/about/education/nsf.png",
    organization: "National Science Foundation",
    detail: "Data-driven economic research, advised by Prof. Paolien Wang",
  },
  {
    title: "Lead Web Developer, Kean WiCyS",
    dates: "Jan 2026 – present",
    logo: "/work-experience/wicys-logo.webp",
    organization: "WiCyS",
    detail:
      "Building and maintaining the chapter's official site, its events and announcements system, and its resource hub",
  },
  {
    title: "Peer mentor and tutor, Code Samurai",
    dates: "Jan 2026 – present",
    logo: "/about/code-samurai-horizontal.png",
    organization: "Kean University",
    detail: "Mentoring fellow CS students",
  },
  {
    title: "Data Visualization and Analytics Intern, GSSRP",
    dates: "Jul 6–30, 2026 · Completed",
    logo: "/about/education/kean.png",
    organization: "Kean University",
    detail:
      "Led daily labs under Dr. Ching-yu Huang, teaching 5 high school students SQL, PHP, MySQL, JavaScript, and Google Charts, from raw datasets to deployed database-driven sites",
  },
];

const education = [
  {
    program: `B.S. Computer Science, ${site.school}`,
    detail: `Expected ${site.graduation}. Dean's List, Spring 2024 and Fall 2025.`,
  },
  {
    program: "CRA UR2PhD",
    detail:
      "Undergraduate research training program (CAHSI/CRA), faculty mentor Dr. Yan Ma, including the conference showcase in New Orleans.",
  },
  {
    program: "CodePath TIP103",
    detail: "Advanced Technical Interview Prep, completed Spring 2026.",
    certificate: "/about/codepath-certificate.pdf",
  },
];

const educationLogos = [
  { file: "kean.png", alt: "Kean University", width: 500, height: 136 },
  { file: "ur2phd.png", alt: "CRA UR2PhD", width: 540, height: 159 },
  { file: "codepath.png", alt: "CodePath", width: 520, height: 48 },
];

/* Photos from the UR2PhD showcase in New Orleans. Square crops live in
   /public/about/; swap a file in place and the tile follows. */
const newOrleans = [
  {
    src: "/about/new-orleans-1.jpg",
    alt: "Vincent Pronel standing beside the Debate Coach research poster at the UR2PhD showcase, the Mississippi river behind him",
  },
  {
    src: "/about/new-orleans-2.jpg",
    alt: "Vincent Pronel with Kiana Nunez and another presenter in front of their posters at the UR2PhD showcase",
  },
  {
    src: "/about/new-orleans-3.jpg",
    alt: "Canal Street in New Orleans at night, a streetcar passing lit hotel towers",
  },
];

const timeline: readonly Milestone[] = [
  {
    when: "Freshman year",
    title: "Kean, by a different route",
    image: { src: "/work-experience/wicys-poster.webp", alt: "Kean University at dusk" },
    what: "Came to Kean for computer engineering, missed the application window, got placed in computer science without knowing what it was.",
  },
  {
    when: "TECH 1010",
    title: "The first storefront",
    graphic: "storefront",
    what: "First thing I ever built: a storefront website in plain HTML, CSS and JavaScript, hosted for the class. A fake shop.",
  },
  {
    when: "Christmas Eve",
    title: "The first paying client",
    image: {
      src: "/work-experience/days-background.webp",
      alt: "Ice cream cones at Day’s Ice Cream",
      logo: { src: "/work-experience/days-logo.webp", width: 680, height: 564 },
    },
    what: "First paying client at a family party. My cousin had just bought an ice cream shop. I offered to build it for free and he tipped me anyway.",
  },
  {
    when: "Feb 2026",
    title: "Testing an AI debate coach",
    image: {
      src: "/research/debate-coach-poster.jpg",
      alt: "Debate Coach Bias & Persuasion Analysis research poster",
      contain: true,
    },
    what: "AI debate coach evaluation with CRA UR2PhD, which found a 100% citation fabrication rate in one condition. Presented in New Orleans.",
  },
  {
    when: "Jun 2026",
    title: "Making Java execution visible",
    image: { src: "/projects/java-execution-visualizer-hero.png", alt: "A Java Execution Visualizer screen with the stack and heap", contain: true },
    what: "UR2PhD-REU fellowship under Dr. Yan Ma, building an AI-assisted Java execution visualizer. Competitively selected, $8,000 funded.",
  },
  {
    when: "Aug 2026",
    title: "A cold pitch to Deaf Shark",
    image: { src: "/work-experience/deaf-opening.webp", alt: "Iced coffee splashing above a Deaf Shark Coffee cup" },
    video: "/work-experience/deaf-opening.mp4",
    what: "Walked into Deaf Shark Coffee with no introduction and pitched a custom ordering and account system. Over 100 users and $1,500 in orders since launch.",
  },
  {
    when: "May 2027",
    title: "Graduation, then a master’s",
    graphic: "graduation",
    what: "Graduating, then a one-year MS. Open to summer internships and new grad software roles.",
  },
];

/* Jobs before this one. They belong on the page: they are most of the reason
   the client work is as patient as it is. */
const beforeThis = [
  "Summer camp counselor, YMCA",
  "Preschool assistant",
  "After-school care assistant",
  "Childcare, YMCA",
  "Food service, The Villas senior living, Holmdel NJ",
];

const tradingCards = [
  { name: "Rayquaza C", src: "/about/rayquaza-c.webp", alt: "Rayquaza C Pokémon card", scale: 1.12 },
  { name: "James Wood", src: "/about/james-wood.webp", alt: "James Wood autographed Topps Chrome rookie card", scale: 1.045 },
  { name: "Raikou ex", src: "/about/raikou-ex.webp", alt: "Raikou ex Pokémon card", scale: 1 },
];



function StoryFigure({ src, alt, caption, href }: {
  src: string;
  alt: string;
  caption: string;
  href?: string;
}) {
  return (
    <Reveal delay={0.1} className="lg:border-t lg:border-line lg:pt-6">
      <figure>
        <div className="relative aspect-video overflow-hidden rounded-[8px] border border-line bg-ink-900">
          <Image src={src} alt={alt} fill sizes="(min-width: 1440px) 580px, (min-width: 1024px) 43vw, 90vw" className="object-cover" />
        </div>
        <figcaption className="mt-3 border-b border-line pb-3 text-sm text-fg-soft">
          {href ? <Link href={href} className="link-sweep">{caption} <span aria-hidden="true">↗</span></Link> : caption}
        </figcaption>
      </figure>
    </Reveal>
  );
}

export default function AboutPage() {
  return (
    <div className="container-site pt-28 sm:pt-32">
      {/* Opening */}
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <header className="lg:col-span-7">
          <RevealLines
            immediate
            as="h1"
            className="display-lg max-w-[18ch] font-semibold text-fg"
            lines={["First generation.", "I learned by building."]}
          />
          <Reveal immediate delay={0.45}>
            <div className="prose-measure mt-10 flex flex-col gap-5">
              <p>
                I&rsquo;m <span className="ink-strong">{site.fullName}</span>, a{" "}
                <span className="ink-code">computer science</span> senior at{" "}
                <span className="ink-navy">{site.school}</span>, graduating{" "}
                <span className="ink-mono">{site.graduation}</span>. Neither of my
                parents went to college. College was never discussed in my house. It
                didn&rsquo;t mean anything there.
              </p>
              <p>
                I had no clear route into tech, so I{" "}
                <span className="ink-serif">worked one out myself</span>.
                Most of the time, I found out whether a decision was right only
                after I&rsquo;d already made it.
              </p>
            </div>
          </Reveal>
        </header>

        {/* Photo. Do not reintroduce `justify-self-end` here: Tailwind emits
            `justify-self: flex-end`, which collapses the grid item to its
            content width, and the `w-full` inside then resolves to ~0. Push
            the inner frame right with auto margins instead. */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-square w-full max-w-[480px] overflow-hidden rounded-[6px] border border-line bg-ink-800 lg:mr-0 lg:ml-auto">
            <Image
              src="/about/headshot-formal.webp"
              alt={`${site.fullName}, computer science senior at ${site.school}`}
              fill
              priority
              sizes="(min-width: 1440px) 480px, (min-width: 1024px) 40vw, 90vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>

      <AboutTimeline milestones={timeline} />

      {/* The wrong major */}
      <section aria-labelledby="major-title" className="mt-24 grid items-start gap-9 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] lg:gap-12">
        <div>
          <SectionHeading id="major-title" title="The wrong major, the right turn." />
          <Reveal>
            <div className="prose-measure mt-8 flex flex-col gap-5">
              <p>
                I came to Kean to be a <span className="ink-serif">computer engineer</span>. I wanted to work with
                hardware. When I got here they told me I&rsquo;d missed the proper
                application window for that program, so they put me in my second
                choice, <span className="ink-code">computer science</span>, and I genuinely did not know what that
                was. I rode it out.
              </p>
              <p>
                First week of an intro <span className="ink-code">Python</span> course there were seniors in the
                room, because it counted as an elective, and they were asking my
                buddy and me for help. I spent that week doubting myself and
                seriously reconsidering whether this was the major for me.
              </p>
              <p className="text-lg leading-relaxed text-fg">
                I never quit anything in my life, especially academically, and I
                wasn&rsquo;t going to start there.
              </p>
              <p>
                So I stayed. I&rsquo;m now <span className="ink-strong">approaching my final semester</span>, and I
                could not be happier about the way that form closing turned out.
              </p>
            </div>
          </Reveal>
        </div>
        <StoryFigure src="/about/kean-campus.jpg" alt="Kean University campus in Union, New Jersey at dusk" caption="Kean University, Union, NJ" />
      </section>

      {/* What it cost */}
      <section aria-labelledby="cost-title" className="mt-24">
        <SectionHeading id="cost-title" title="What it cost to get here." />
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="prose-measure flex flex-col gap-5">
              <p>
                Money has been the reason I couldn&rsquo;t do things a lot of
                the time. I couldn&rsquo;t go to <span className="ink-mono">PyCon</span> in California last year,
                and I can&rsquo;t go to the one coming up either. That is the
                kind of thing that doesn&rsquo;t show up anywhere on a
                transcript, and it is most of{" "}
                <span className="ink-serif">what being first generation actually feels like</span>.
              </p>
              <p>
                Before any of this was a career, it was whatever paid. Most of
                it was looking after other people&rsquo;s kids, and some of it
                was serving dinner to people much older than me. I&rsquo;d put
                those years up against any internship for teaching me how to{" "}
                <span className="ink-strong">talk to a client who is upset and short on time</span>.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="eyebrow">Before this</p>
            <ul className="mt-5 flex flex-col divide-y divide-line border-y border-line">
              {beforeThis.map((job) => (
                <li key={job} className="py-3.5 text-sm leading-relaxed text-fg-soft">
                  {job}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Client work */}
      <section aria-labelledby="clients-title" className="mt-24 grid items-start gap-9 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <SectionHeading id="clients-title" title="The nerve to make the pitch." />
          <Reveal>
            <div className="prose-measure mt-8 flex flex-col gap-5">
              <p>
                It took me a while to see how much I&rsquo;d picked up from my
                parents. They both sell for a living, and watching them gave me
                the nerve to walk into a room and{" "}
                <span className="ink-serif">make the case for what I could build</span>.
              </p>
              <p>
                <span className="ink-strong">Day&rsquo;s Ice Cream</span> was my first paying client. I built the
                owner a site he could update himself. For <span className="ink-strong">AIO Training</span>, I
                replaced manual scheduling with online booking and payments.
                For <span className="ink-strong">Tedi&rsquo;s Hair Studio</span>, I built a site where people could
                see the studio&rsquo;s cuts, read reviews, and book an appointment.
              </p>
              <p>
                <span className="ink-strong">Deaf Shark Coffee</span> was the first client I won with{" "}
                <span className="ink-chroma">a cold pitch</span>.
                I walked into the shop in Union without an introduction and
                pitched a site where customers could place orders online and
                see their order history.
              </p>
            </div>
            <Link
              href="/projects?cat=freelance"
              className="link-sweep mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent"
            >
              Explore client work <span aria-hidden="true">↗</span>
            </Link>
          </Reveal>
        </div>
        <StoryFigure
          src="/projects/deaf-shark-coffee-hero.png"
          alt="The Deaf Shark Coffee storefront built after the cold pitch"
          caption="Deaf Shark Coffee case study"
          href="/projects/deaf-shark-coffee"
        />
      </section>

      {/* Roles */}
      <section aria-labelledby="roles-title" className="mt-24">
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
          <h2 id="roles-title" className="display-md font-semibold text-fg">Five roles in 2026.</h2>
          <Link href="/timeline" className="inline-flex items-center gap-6 border border-current px-5 py-3 font-mono text-sm font-semibold hover:text-accent">
            View full timeline <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {roles.map((role, i) => (
            <li key={role.title}>
              <Reveal delay={i * 0.05}>
                <div className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-x-5 gap-y-3 py-6 lg:grid-cols-[6rem_1fr_1.4fr] lg:gap-x-10">
                  <Image src={role.logo} alt={role.organization} width={96} height={56}
                    className={`mx-auto h-12 w-full object-contain lg:h-14 ${role.logo.endsWith("kean.png") ? "brightness-0" : ""} ${role.logo.includes("code-samurai") ? "scale-125 lg:scale-150" : ""}`} />
                  <div>
                    <h3 className="text-lg leading-snug font-semibold text-fg">{role.title}</h3>
                    <p className="mt-2 font-mono text-xs tracking-wide text-fg-soft">{role.dates}</p>
                  </div>
                  <p className="col-span-2 text-sm leading-relaxed text-fg-soft sm:col-span-1 sm:col-start-2 lg:col-start-3">{role.detail}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Skills */}
      <section aria-labelledby="skills-title" className="mt-24">
        <SectionHeading id="skills-title" title="My stack in practice." border={false} />
        <Reveal delay={0.1}>
          <div className="mt-8">
            <SkillsGrid />
          </div>
        </Reveal>
      </section>

      {/* Education */}
      <section aria-labelledby="education-title" className="mt-24">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading id="education-title" title="Education and training." />
            <Reveal delay={0.08}>
              <ul aria-label="Education and research organizations" className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4">
                {educationLogos.map(({ file, alt, width, height }) => (
                  <li key={file} className={`flex min-h-24 items-center justify-center px-3 py-5 sm:px-5`}>
                    <Image
                      src={`/about/education/${file}`}
                      alt={alt}
                      width={width}
                      height={height}
                      sizes="(min-width: 640px) 160px, 36vw"
                      className={`h-auto w-full max-w-40 ${file === "kean.png" ? "brightness-0" : ""}`}
                    />
                  </li>
                ))}
                <li className="flex min-h-24 items-center justify-center gap-2 px-3 py-4 sm:gap-3 sm:px-5">
                  <Image
                    src="/about/education/nsf.png"
                    alt="U.S. National Science Foundation"
                    width={240}
                    height={241}
                    sizes="(min-width: 640px) 56px, 36px"
                    className="h-auto w-9 shrink-0 sm:w-14"
                  />
                  <p className="text-xs leading-snug font-semibold text-fg sm:text-sm">
                    IUSE Scholars Academy
                    <span className="mt-1 block text-[11px] font-normal text-fg-soft sm:text-xs">NSF-funded program</span>
                  </p>
                </li>
              </ul>
            </Reveal>
          </div>
          <ul className="flex flex-col divide-y divide-line border-y border-line lg:col-span-7">
            {education.map((item, i) => (
              <li key={item.program}>
                <Reveal delay={i * 0.06}>
                  <div className="py-6">
                    <p className="text-lg font-semibold text-fg">{item.program}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-soft">{item.detail}</p>
                    {item.certificate && (
                      <a
                        href={item.certificate}
                        target="_blank"
                        rel="noopener"
                        className="link-sweep mt-3 inline-flex items-center gap-2 py-1 text-sm font-medium text-accent"
                      >
                        View certificate (PDF) <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

        </div>
        <Reveal delay={0.1} className="mt-10 sm:mt-14">
          <figure>
            <figcaption className="eyebrow">The New Orleans showcase · UR2PhD</figcaption>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {newOrleans.map((photo) => (
                <div key={photo.src} className="relative aspect-square overflow-hidden rounded-[8px] border border-line bg-ink-900">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1440px) 438px, (min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </figure>
        </Reveal>
      </section>

      {/* Hobbies */}
      <section aria-labelledby="offline-title" className="mt-24">
        <div className="grid items-center gap-10 border-t border-line py-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">Outside of work</p>
            <h2 id="offline-title" className="display-md mt-4 font-semibold">Cards, baseball, and music.</h2>
            <p className="prose-measure mt-5 max-w-[45ch]">
              I collect and trade Pok&eacute;mon and sports cards, root for the Yankees and Giants,
              and keep Lorde and Fleetwood Mac in rotation. Pick a record in my listening room
              and the cat will put it on for you.
            </p>
            <Link href="/hobbies" scroll className="mt-7 inline-flex items-center gap-6 border border-current px-5 py-3 font-mono text-sm font-semibold hover:text-accent">
              View all hobbies <span aria-hidden="true">&rarr;</span>
            </Link>
          </Reveal>
          <div className="relative isolate mx-auto aspect-[8/5] w-full max-w-xl">
            <div aria-hidden="true" className="absolute top-0 right-[4%] aspect-square w-[48%] rounded-full shadow-xl"
              style={{ background: "linear-gradient(125deg, transparent 30%, #ffffff30, transparent 70%), repeating-radial-gradient(#141415 0 2px, #333 2px 3px)" }} />
            <Image src="/about/art-landslide.jpg" alt="Fleetwood Mac album sleeve" width={300} height={300}
              className="absolute top-[3%] right-[23%] w-[48%] rotate-6 shadow-xl" />
            <ul aria-label="Cards from my collection" className="absolute bottom-[4%] left-[4%] flex w-[72%] items-end">
              {tradingCards.map((card, i) => (
                <li key={card.src} className="relative w-[36%] shrink-0 hover:z-10"
                  style={{ marginLeft: i ? "-6%" : 0, transform: `rotate(${(i - 1) * 9}deg)` }}>
                  <TiltCard {...card} caption={false} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section
        aria-labelledby="why-title"
        data-about-closing
        className="mt-16 rounded-[12px] border border-line bg-ink-900/55 px-5 py-8 sm:mt-20 sm:px-10 sm:py-11 lg:px-12"
      >
        <Reveal className="grid items-start gap-5 lg:grid-cols-[minmax(12rem,1fr)_minmax(0,3fr)] lg:gap-10">
          <h2 id="why-title" className="display-lg font-semibold text-fg">Why I build.</h2>
          <p className="max-w-[36ch] text-[clamp(1.35rem,2.45vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.035em] text-balance text-fg">
            I&rsquo;m building for myself and my family. I want to give them
            what&rsquo;s always been out of reach.
          </p>
        </Reveal>
      </section>
    </div>
  );
}
