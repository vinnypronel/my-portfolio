import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AboutTimeline, type Milestone } from "@/components/about/AboutTimeline";
import { Reveal, RevealLines } from "@/components/Reveal";
import { SkillsGrid } from "@/components/SkillsGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Vincent",
  description:
    "Vincent Pronel is a first-generation computer science senior at Kean University. The $250 computer, the wrong major, five paying clients, and two conference presentations.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Vincent · Vincent Pronel",
    description:
      "First generation, no one to shadow. How a $250 Christmas build turned into five paying clients and two conference presentations.",
    images: ["/opengraph-image"],
  },
};

/**
 * Roles held this year. Active ones carry no marker; anything finished gets a
 * `completed` label so a wrapped-up role never reads as if it's still running.
 */
const roles: { title: string; detail: string; completed?: string }[] = [
  {
    title: `Founder, ${site.studio}`,
    detail:
      "Design, build, and maintenance of production sites and booking platforms for New Jersey businesses",
  },
  {
    title: "Researcher, IUSE Scholars Academy",
    detail: "Data-driven economic research, advised by Prof. Paolien Wang",
  },
  {
    title: "Lead Web Developer, Kean WiCyS",
    detail:
      "E-board role; building and maintaining the chapter's official site, its events and announcements system, and its resource hub",
  },
  {
    title: "Peer mentor and tutor, Code Samurai",
    detail: "Mentoring fellow CS students",
  },
  {
    title: "Data Visualization and Analytics Intern, GSSRP",
    detail:
      "Led daily labs under Dr. Ching-yu Huang, teaching 5 high school students SQL, PHP, MySQL, JavaScript, and Google Charts, from raw datasets to deployed database-driven sites",
    completed: "Completed · Jul 6 to 30, 2026",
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
  { file: "kean.png", alt: "Kean University", width: 500, height: 136, tile: "bg-[#003057]" },
  { file: "ur2phd.png", alt: "CRA UR2PhD", width: 540, height: 159, tile: "bg-ink-900/60" },
  { file: "codepath.png", alt: "CodePath", width: 520, height: 48, tile: "bg-ink-900/60" },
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
    when: "Age 12",
    title: "A PC built for mods",
    graphic: "computer",
    what: "Asked for computer parts for Christmas and built a $250 PC with my older brother, to play game mods on.",
  },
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

/* Static on purpose. A Spotify embed is a third-party iframe that fights the
   theme and costs more than it returns.
   Covers come from the iTunes Search API, which returns the artwork for the
   actual release, and are stored at 300px in /public/about/. A row without
   `art` falls back to a marked tile, so a new track can be added before its
   cover is.
   PLACEHOLDER: to link a row out, add `href` and wrap the title in an <a>. */
const onRepeat: { title: string; artist: string; duration: string; art?: string }[] = [
  { title: "Team", artist: "Lorde", duration: "3:13", art: "/about/art-team.jpg" },
  {
    title: "Semi-Charmed Life",
    artist: "Third Eye Blind",
    duration: "4:28",
    art: "/about/art-semi-charmed-life.jpg",
  },
  { title: "Landslide", artist: "Fleetwood Mac", duration: "3:19", art: "/about/art-landslide.jpg" },
  {
    title: "We Are the People",
    artist: "Empire of the Sun",
    duration: "4:27",
    art: "/about/art-we-are-the-people.jpg",
  },
  { title: "Vienna", artist: "Billy Joel", duration: "3:33", art: "/about/art-vienna.jpg" },
  {
    title: "Can’t Take My Eyes Off You",
    artist: "Frankie Valli",
    duration: "3:23",
    art: "/about/art-cant-take-my-eyes-off-you.jpg",
  },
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
            lines={["First generation.", "No one to shadow."]}
          />
          <Reveal immediate delay={0.45}>
            <div className="prose-measure mt-10 flex flex-col gap-5">
              <p>
                I&rsquo;m {site.fullName}, a computer science senior at{" "}
                {site.school}, graduating {site.graduation}. Neither of my
                parents went to college. College was never discussed in my house. It
                didn&rsquo;t mean anything there.
              </p>
              <p>
                So the thing I carry that someone with a parent in tech
                doesn&rsquo;t is simple: there was no direction and no one to
                shadow. I had to work out the route myself, and most of the
                time I was finding out whether a decision was right only after
                I&rsquo;d already made it.
              </p>
            </div>
          </Reveal>
        </header>

        {/* Photo. Do not reintroduce `justify-self-end` here: Tailwind emits
            `justify-self: flex-end`, which collapses the grid item to its
            content width, and the `w-full` inside then resolves to ~0. Push
            the inner frame right with auto margins instead. */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-[6px] border border-line bg-ink-800 lg:mr-0 lg:ml-auto">
            <Image
              src="/about/headshot-formal.webp"
              alt={`${site.fullName}, computer science senior at ${site.school}`}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 32vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>

      <AboutTimeline milestones={timeline} />

      {/* The machine */}
      <section aria-labelledby="machine-title" className="mt-24">
        <SectionHeading id="machine-title" title="It started with a $250 PC." />
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="prose-measure flex flex-col gap-5">
              <p>
                When I was twelve I asked for computer parts for Christmas. My
                older brother helped me put them together, and the result was a
                $250 machine I built to play video game mods on. He isn&rsquo;t
                the reason I ended up in software, but if it weren&rsquo;t for
                him I don&rsquo;t know that I&rsquo;d ever have built that
                computer at all.
              </p>
              <p>
                I learned nearly everything I know on that desktop, upgrading it
                piece by piece over the years, alongside a laptop my father
                passed down to me for school. Not a lab machine, not a
                university loaner. The one I assembled myself and kept
                assembling.
              </p>
              <p>
                The first thing I ever built that made me think I could do this
                was a storefront website in TECH1010: plain HTML, CSS, and
                JavaScript, hosted for the class. It was a fake shop. Four years
                later I built a real one, with accounts and money moving through
                it, for a coffee roaster in Union.
              </p>
            </div>
          </Reveal>

          {/* PLACEHOLDER: a photo of the desktop, the desk, or the current
              setup belongs here. Drop it in /public/about/setup.jpg and
              replace this block with an <Image> of the same aspect ratio.
              This page argues that the machine matters; it should show it. */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div
              role="img"
              aria-label="Photo of the desktop build, coming soon"
              className="flex aspect-[4/3] items-end rounded-[6px] border border-dashed border-line-strong bg-ink-900 p-5"
            >
              <span className="font-mono text-[10px] tracking-[0.14em] text-fg-faint uppercase">
                The desk / photo pending
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The wrong major */}
      <section aria-labelledby="major-title" className="mt-24 grid items-start gap-9 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <SectionHeading id="major-title" title="The wrong major, the right turn." />
          <Reveal>
            <div className="prose-measure mt-8 flex flex-col gap-5">
              <p>
                I came to Kean to be a computer engineer. I wanted to work with
                hardware. When I got here they told me I&rsquo;d missed the proper
                application window for that program, so they put me in my second
                choice, computer science, and I genuinely did not know what that
                was. I rode it out.
              </p>
              <p>
                First week of an intro Python course there were seniors in the
                room, because it counted as an elective, and they were asking my
                buddy and me for help. I spent that week doubting myself and
                seriously reconsidering whether this was the major for me.
              </p>
              <p className="text-lg leading-relaxed text-fg">
                I never quit anything in my life, especially academically, and I
                wasn&rsquo;t going to start there.
              </p>
              <p>
                So I stayed. I&rsquo;m now approaching my final semester, and I
                could not be happier about the way that form closing turned out.
              </p>
            </div>
          </Reveal>
        </div>
        <StoryFigure src="/work-experience/wicys-poster.webp" alt="Kean University campus at dusk" caption="Kean University, Union, NJ" />
      </section>

      {/* What it cost */}
      <section aria-labelledby="cost-title" className="mt-24">
        <SectionHeading id="cost-title" title="What it cost to get here." />
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="prose-measure flex flex-col gap-5">
              <p>
                Money has been the reason I couldn&rsquo;t do things a lot of
                the time. I couldn&rsquo;t go to PyCon in California last year,
                and I can&rsquo;t go to the one coming up either. That is the
                kind of thing that doesn&rsquo;t show up anywhere on a
                transcript, and it is most of what being first generation
                actually feels like.
              </p>
              <p>
                Before any of this was a career, it was whatever paid. Most of
                it was looking after other people&rsquo;s kids, and some of it
                was serving dinner to people much older than me. I&rsquo;d put
                those years up against any internship for teaching me how to
                talk to a client who is upset and short on time.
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
                the nerve to walk into a room and make the case for what I could
                build.
              </p>
              <p>
                Day&rsquo;s Ice Cream was my first paying client. I built the
                owner a site he could update himself. For AIO Training, I
                replaced manual scheduling with online booking and payments.
                For Tedi&rsquo;s Hair Studio, I built a site where people could
                see the studio&rsquo;s cuts, read reviews, and book an appointment.
              </p>
              <p>
                Deaf Shark Coffee was the first client I won with a cold pitch.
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
        <SectionHeading id="roles-title" title="Five roles this year." />
        <ul className="mt-12 flex flex-col divide-y divide-line border-y border-line">
          {roles.map((role, i) => (
            <li key={role.title}>
              <Reveal delay={i * 0.05}>
                <div className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-8">
                  <span className="font-mono text-xs text-fg-faint sm:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p
                    className={`text-lg font-semibold sm:col-span-4 ${
                      role.completed ? "text-fg-soft" : "text-fg"
                    }`}
                  >
                    {role.title}
                  </p>
                  <div className="sm:col-span-7">
                    <p className="text-sm leading-relaxed text-fg-soft">{role.detail}</p>
                    {role.completed && (
                      <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-fg-faint uppercase">
                        {role.completed}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Skills */}
      <section aria-labelledby="skills-title" className="mt-24">
        <SectionHeading id="skills-title" title="My stack in practice." />
        <Reveal delay={0.1}>
          <div className="mt-12">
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
                {educationLogos.map(({ file, alt, width, height, tile }) => (
                  <li key={file} className={`flex min-h-24 items-center justify-center rounded-lg border border-line px-3 py-5 sm:px-5 ${tile}`}>
                    <Image
                      src={`/about/education/${file}`}
                      alt={alt}
                      width={width}
                      height={height}
                      sizes="(min-width: 640px) 160px, 36vw"
                      className="h-auto w-full max-w-40"
                    />
                  </li>
                ))}
                <li className="flex min-h-24 items-center justify-center gap-2 rounded-lg border border-line bg-ink-900/60 px-3 py-4 sm:gap-3 sm:px-5">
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
        <SectionHeading id="offline-title" title="Cards, baseball, and music." />
        <div className="mt-9 grid gap-12 sm:mt-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="prose-measure flex flex-col gap-5">
              <p>
                I collect Pokemon and sports cards, and I resell product and
                cards I no longer want. It scratches exactly the same itch as
                the client work: find the thing people undervalue, know why it
                is worth more than they think, and make the trade.
              </p>
              <p>
                Otherwise it&rsquo;s baseball first and football second. Yankees
                and Giants. I grew up in Bayville, moved to Old Bridge, and
                I&rsquo;ve been in Elizabeth since I started college. None of
                those places mean a great deal to me. I just want to get us out
                comfortably.
              </p>
            </div>
            <ul aria-label="Pokémon and sports cards" className="mt-6 grid max-w-[20rem] grid-cols-3 gap-3 sm:mt-7 sm:max-w-[28rem] sm:gap-4">
              {tradingCards.map((card) => (
                <li key={card.src} className="min-w-0">
                  <figure>
                    <div className="relative aspect-[5/7] overflow-hidden rounded-[5%] bg-ink-900 shadow-sm">
                      <Image
                        src={card.src}
                        alt={card.alt}
                        fill
                        sizes="(min-width: 640px) 139px, (min-width: 360px) 99px, 28vw"
                        className="object-cover"
                        style={{ transform: `scale(${card.scale})` }}
                      />
                    </div>
                    <figcaption className="mt-2 text-xs font-medium text-fg-soft sm:text-sm">{card.name}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5 lg:-mt-6 lg:-ml-6 lg:self-center">
            {/* Built as a dark panel rather than four Spotify iframes. Real
                embeds are third-party frames that would undo the page-weight
                work, and they impose their own colours on a warm page. This
                borrows the track-list shape instead. */}
            <div className="rounded-[10px] bg-dark p-5 text-dark-fg sm:p-6 lg:p-7">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-dark-accent"
                >
                  <svg viewBox="0 0 24 24" className="size-4 translate-x-px" fill="var(--color-dark)">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-dark-fg-soft uppercase">
                    On repeat while I work
                  </p>
                  <p className="mt-0.5 text-sm text-dark-fg">{onRepeat.length} tracks</p>
                </div>

                {/* Spotify's mark, in their green, unmodified, which is what
                    their brand guidelines ask for. PLACEHOLDER: this is not
                    linked to anything yet. Give it the playlist URL and wrap
                    it in an <a>, otherwise the mark implies a connection to
                    Spotify that the card does not actually have. */}
                <svg
                  viewBox="0 0 24 24"
                  role="img"
                  aria-label="Spotify"
                  className="size-6 shrink-0"
                  fill="#1DB954"
                >
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.24-.899-.6-.12-.421.24-.781.6-.901 4.561-1.021 8.52-.6 11.64 1.32.42.18.479.659.241 1.082zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                </svg>
              </div>

              <ol className="mt-5 flex flex-col">
                {onRepeat.map((track, i) => (
                  <li
                    key={track.title}
                    className="group flex items-center gap-2 rounded-[6px] px-2 py-2 transition-colors duration-200 hover:bg-dark-soft sm:gap-3 lg:py-2.5"
                  >
                    <span className="w-4 shrink-0 text-right font-mono text-[11px] text-dark-fg-soft tabular-nums">
                      {i + 1}
                    </span>

                    {/* `block` matters on the art wrapper: a bare span is
                        display:inline, so the size utilities never apply, the
                        box collapses and a `fill` image never loads. */}
                    {track.art ? (
                      <span className="relative block size-9 shrink-0 overflow-hidden rounded-[3px] sm:size-10 lg:size-11">
                        <Image
                          src={track.art}
                          alt={`${track.title} by ${track.artist}, album artwork`}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </span>
                    ) : (
                      <span
                        aria-hidden
                        className="flex size-9 shrink-0 items-center justify-center rounded-[3px] bg-dark-soft sm:size-10 lg:size-11"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="size-4"
                          fill="none"
                          stroke="var(--color-dark-fg-soft)"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        >
                          <path d="M9 18V5l10-2v13" />
                          <circle cx="6.5" cy="18" r="2.5" />
                          <circle cx="16.5" cy="16" r="2.5" />
                        </svg>
                      </span>
                    )}

                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-dark-fg">{track.title}</span>
                      <span className="block truncate text-[13px] text-dark-fg-soft">
                        {track.artist}
                      </span>
                    </span>
                    <time
                      dateTime={`PT${track.duration.replace(":", "M")}S`}
                      className="shrink-0 text-right font-mono text-[11px] text-dark-fg-soft tabular-nums sm:text-xs"
                    >
                      {track.duration}
                    </time>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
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
