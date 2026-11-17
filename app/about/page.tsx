import type { Metadata } from "next";
import Image from "next/image";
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
    detail: "Advanced Technical Interview Prep, completed.",
  },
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

/* The arc, compressed. Nine lines carry what used to take several
   paragraphs, so a reader gets the whole shape before deciding how much of
   the prose below to read. Every entry is from his own account. */
const timeline = [
  {
    when: "Age 12",
    what: "Asked for computer parts for Christmas and built a $250 PC with my older brother, to play game mods on.",
  },
  {
    when: "Freshman year",
    what: "Came to Kean for computer engineering, missed the application window, got placed in computer science without knowing what it was.",
  },
  {
    when: "TECH 1010",
    what: "First thing I ever built: a storefront website in plain HTML, CSS and JavaScript, hosted for the class. A fake shop.",
  },
  {
    when: "Christmas Eve",
    what: "First paying client at a family party. My cousin had just bought an ice cream shop. I offered to build it for free and he tipped me anyway.",
  },
  {
    when: "Feb 2026",
    what: "AI debate coach evaluation with CRA UR2PhD, which found a 100% citation fabrication rate in one condition. Presented in New Orleans.",
  },
  {
    when: "Jun 2026",
    what: "UR2PhD-REU fellowship under Dr. Yan Ma, building an AI-assisted Java execution visualizer. Competitively selected, $8,000 funded.",
  },
  {
    when: "Aug 2026",
    what: "Walked into Deaf Shark Coffee with no introduction and pitched a custom ordering and account system. Over 100 users and $1,500 in orders since launch.",
  },
  {
    when: "May 2027",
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

/* Static on purpose. A Spotify embed is a third-party iframe that fights the
   theme and costs more than it returns.
   PLACEHOLDER: `art` is the cover image for each row, and none are supplied
   yet, so every row falls back to a marked tile. Drop square images in
   /public/about/ and set the path here, e.g. art: "/about/art-vienna.jpg".
   They are album covers, so they are someone else's artwork: that is a call
   for Vincent to make, which is why nothing was fetched automatically.
   PLACEHOLDER: to link a row out, add `href` and wrap the title in an <a>. */
const onRepeat: { title: string; artist: string; art?: string }[] = [
  { title: "Teams", artist: "Lorde" },
  { title: "Semi-Charmed Life", artist: "Third Eye Blind" },
  { title: "Landslide", artist: "Fleetwood Mac" },
  { title: "We Are the People", artist: "Empire of the Sun" },
  { title: "Vienna", artist: "Billy Joel" },
  { title: "Can’t Take My Eyes Off You", artist: "Frankie Valli" },
];

export default function AboutPage() {
  return (
    <div className="container-site pt-28 pb-8 sm:pt-32">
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
                parents went to college. My mother sells makeup and manages an
                indoor pickleball court. My father sells insurance and
                investments. College was never discussed in my house. It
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
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-[6px] border border-line bg-ink-800 lg:mr-0 lg:ml-auto">
            <Image
              src="/about/headshot.jpg"
              alt={`${site.fullName}, computer science senior at ${site.school}`}
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 32vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* The arc, before any of the prose. A reader who stops here still
          leaves knowing the shape of it. */}
      <section aria-labelledby="timeline-title" className="mt-24">
        <h2 id="timeline-title" className="eyebrow">
          A brief timeline
        </h2>
        <ul className="mt-6 flex flex-col divide-y divide-line border-y border-line">
          {timeline.map((row) => (
            <li key={row.when}>
              <Reveal>
                <div className="grid gap-1.5 py-4 sm:grid-cols-12 sm:gap-8">
                  <span className="font-mono text-[11px] tracking-[0.14em] text-fg-faint uppercase sm:col-span-3">
                    {row.when}
                  </span>
                  <p className="text-[15px] leading-relaxed text-fg-soft sm:col-span-9">
                    {row.what}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* The machine */}
      <section aria-labelledby="machine-title" className="mt-24">
        <SectionHeading
          id="machine-title"
          eyebrow="Where it started"
          lines={["A $250 computer", "and a lot of guessing."]}
        />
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
      <section aria-labelledby="major-title" className="mt-24">
        <SectionHeading
          id="major-title"
          eyebrow="The turn"
          lines={["I was put in", "the wrong major."]}
        />
        <Reveal>
          <div className="prose-measure mt-12 flex flex-col gap-5">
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
      </section>

      {/* What it cost */}
      <section aria-labelledby="cost-title" className="mt-24">
        <SectionHeading
          id="cost-title"
          eyebrow="What it cost"
          lines={["The parts nobody", "puts on a resume."]}
        />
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

      {/* The thread under the client work. The two stories themselves are in
          the timeline now, so this keeps only what they add up to. */}
      <section aria-labelledby="clients-title" className="mt-24">
        <SectionHeading
          id="clients-title"
          eyebrow="How the work started"
          lines={["What I actually", "inherited."]}
        />
        <Reveal>
          <p className="prose-measure mt-10">
            It took me a while to notice the obvious thing: both of my parents
            sell for a living. I didn&rsquo;t inherit a path into software. What
            I inherited was the nerve to walk into a room and make the case.
            That is the only reason there was ever a second client.
          </p>
        </Reveal>
      </section>

      {/* Roles */}
      <section aria-labelledby="roles-title" className="mt-24">
        <SectionHeading id="roles-title" eyebrow="Roles" lines={["Five hats,", "worn this year."]} />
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
        <SectionHeading id="skills-title" eyebrow="Toolbox" lines={["The stack,", "in practice."]} />
        <Reveal delay={0.1}>
          <div className="mt-12">
            <SkillsGrid />
          </div>
        </Reveal>
      </section>

      {/* Education */}
      <section aria-labelledby="education-title" className="mt-24">
        <SectionHeading
          id="education-title"
          eyebrow="Education and training"
          lines={["Programs that", "shaped the work."]}
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <ul className="flex flex-col divide-y divide-line border-y border-line lg:col-span-7">
            {education.map((item, i) => (
              <li key={item.program}>
                <Reveal delay={i * 0.06}>
                  <div className="py-6">
                    <p className="text-lg font-semibold text-fg">{item.program}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-fg-soft">{item.detail}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          {/* New Orleans photo moment */}
          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <p className="eyebrow">The New Orleans showcase · UR2PhD</p>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {newOrleans.map((photo) => (
                  <div
                    key={photo.src}
                    className="relative aspect-square overflow-hidden rounded-[6px] border border-line bg-ink-900"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 1024px) 30vw, 12vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Away from the screen */}
      <section aria-labelledby="offline-title" className="mt-24">
        <SectionHeading
          id="offline-title"
          eyebrow="Away from the screen"
          lines={["Cards, baseball,", "and a short playlist."]}
        />
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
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
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            {/* Built as a dark panel rather than four Spotify iframes. Real
                embeds are third-party frames that would undo the page-weight
                work, and they impose their own colours on a warm page. This
                borrows the track-list shape instead. */}
            <div className="rounded-[10px] bg-dark p-5 text-dark-fg sm:p-6">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-dark-accent"
                >
                  <svg viewBox="0 0 24 24" className="size-4 translate-x-px" fill="var(--color-dark)">
                    <path d="M8 5.5v13l11-6.5z" />
                  </svg>
                </span>
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-dark-fg-soft uppercase">
                    On repeat while I work
                  </p>
                  <p className="mt-0.5 text-sm text-dark-fg">{onRepeat.length} tracks</p>
                </div>
              </div>

              <ol className="mt-5 flex flex-col">
                {onRepeat.map((track, i) => (
                  <li
                    key={track.title}
                    className="group flex items-center gap-3 rounded-[6px] px-2 py-2 transition-colors duration-200 hover:bg-dark-soft"
                  >
                    <span className="w-4 shrink-0 text-right font-mono text-[11px] text-dark-fg-soft tabular-nums">
                      {i + 1}
                    </span>

                    {track.art ? (
                      <span className="relative size-10 shrink-0 overflow-hidden rounded-[3px]">
                        <Image
                          src={track.art}
                          alt={`${track.title} by ${track.artist}, album artwork`}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </span>
                    ) : (
                      <span
                        aria-hidden
                        className="flex size-10 shrink-0 items-center justify-center rounded-[3px] bg-dark-soft"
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
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing */}
      <section aria-labelledby="why-title" className="mt-24 border-t border-line pt-12">
        <Reveal>
          <p className="eyebrow">Why</p>
          <h2 id="why-title" className="display-md mt-6 max-w-[22ch] font-medium text-fg">
            I&rsquo;m building for myself and for my mother. I want to be able
            to give her everything she has ever deserved in this life.
          </h2>
        </Reveal>
      </section>
    </div>
  );
}
