import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TiltCard } from "@/components/about/TiltCard";
import { RecordPlayer, type Track } from "@/components/hobbies/RecordPlayer";
import { Reveal, RevealLines } from "@/components/Reveal";
import styles from "./hobbies.module.css";

export const metadata: Metadata = {
  title: "Hobbies & Interests",
  description:
    "Baseball, collecting Pokémon and sports cards, music on repeat, and freelance client builds outside of coursework.",
  alternates: { canonical: "/hobbies" },
  openGraph: {
    title: "Hobbies & Interests · Vincent Pronel",
    description:
      "Yankees baseball, Pokémon and sports cards, music on repeat, and freelance work.",
    images: ["/opengraph-image"],
  },
};

const cards = [
  {
    name: "Rayquaza C",
    src: "/about/rayquaza-c.webp",
    alt: "Rayquaza C Pokémon card from Vincent’s collection",
    scale: 1.12,
  },
  {
    name: "James Wood",
    src: "/about/james-wood.webp",
    alt: "James Wood autographed Topps Chrome rookie card from Vincent’s collection",
    scale: 1.045,
  },
  {
    name: "Raikou ex",
    src: "/about/raikou-ex.webp",
    alt: "Raikou ex Pokémon card from Vincent’s collection",
    scale: 1,
  },
];

const tracks: Track[] = [
  {
    title: "Team",
    artist: "Lorde",
    duration: "3:13",
    art: "/about/art-team.jpg",
    spotifyId: "1RjUaJM9aKGixVZlbcFUZv",
    youtubeIds: ["EvzsL7JjHkM", "YQxK8OmNbWE"],
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/74/c2/46/74c24675-7cdd-d09e-b39c-223a2881686d/mzaf_13266583961202843842.plus.aac.p.m4a",
  },
  {
    title: "Semi-Charmed Life",
    artist: "Third Eye Blind",
    duration: "4:28",
    art: "/about/art-semi-charmed-life.jpg",
    spotifyId: "42et6fnHCw1HIPSrdPprMl",
    youtubeIds: ["WwwUeGXe2wo", "beINamVRGy4"],
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d2/cc/8f/d2cc8f6e-34cd-2bed-40ee-ce88d1abef67/mzaf_17781769716708632611.plus.aac.p.m4a",
  },
  {
    title: "Landslide",
    artist: "Fleetwood Mac",
    duration: "3:19",
    art: "/about/art-landslide.jpg",
    spotifyId: "5ihS6UUlyQAfmp48eSkxuQ",
    youtubeIds: ["ONzuVds6hPE", "G_I90DnOpe0"],
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c3/ef/3a/c3ef3af9-c1bd-6c59-8c43-b5ca5398b928/mzaf_7314623142360207399.plus.aac.p.m4a",
  },
  {
    title: "We Are the People",
    artist: "Empire of the Sun",
    duration: "4:27",
    art: "/about/art-we-are-the-people.jpg",
    spotifyId: "3zEN0ii6s4DHHBpnTp3RP7",
    youtubeIds: ["2rm0gwqCR_0", "J7MFQAB6R-Q"],
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2f/e8/87/2fe887e4-4bb7-161b-86b2-227bfd8e6fa5/mzaf_17662569943770409881.plus.aac.p.m4a",
  },
  {
    title: "Vienna",
    artist: "Billy Joel",
    duration: "3:33",
    art: "/about/art-vienna.jpg",
    spotifyId: "7gREIuHognJFspylIDJ94p",
    youtubeIds: ["fV_-a0P2L3o", "1XJpqanQvOc"],
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e8/d2/03/e8d203cc-ce97-278b-5abb-c6de33d36d37/mzaf_5153648922176185845.plus.aac.p.m4a",
  },
  {
    title: "Can’t Take My Eyes Off You",
    artist: "Frankie Valli",
    duration: "3:23",
    art: "/about/art-cant-take-my-eyes-off-you.jpg",
    spotifyId: "1WGWauvubSyDZYSCGqZt1k",
    youtubeIds: ["ZWrhh8iMvhE", "LcJm1pOswfM"],
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7a/2e/17/7a2e1747-7e64-edf2-c29b-2c86c15011b4/mzaf_6591723009430087093.plus.aac.p.m4a",
  },
];

const clients = [
  {
    name: "Deaf Shark Coffee",
    detail: "Cold pitch → ordering platform",
    image: "/projects/deaf-shark-coffee-hero.png",
    href: "/projects/deaf-shark-coffee",
  },
  {
    name: "Day’s Ice Cream",
    detail: "First paying client",
    image: "/projects/days-ice-cream-hero.png",
    href: "/projects/days-ice-cream",
  },
  {
    name: "AIO Training",
    detail: "Booking and payments",
    image: "/projects/aio-training-hero.png",
    href: "/projects/aio-training",
  },
];

const principles = [
  ["The collector", "Notices condition, scarcity, provenance, and the detail everyone else skipped."],
  ["The fan", "Understands that loyalty is emotional, and that the best experiences make people feel part of something."],
  ["The listener", "Cares about pacing, contrast, sequencing, and knowing when a moment needs room to breathe."],
  ["The freelancer", "Turns an observation into a pitch, a pitch into a system, and a system into something useful."],
] as const;

export default function HobbiesPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="hobbies-title">
        <div className={styles.heroScene} aria-hidden="true">
          <video
            className={styles.heroVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            poster="/hobbies/emerald-scroll.webp"
          >
            <source src="/hobbies/emerald-scroll.mp4" type="video/mp4" />
          </video>
        </div>

        <div className={`container-site ${styles.heroContent}`}>
          <div className={styles.heroHeading}>
            <RevealLines
              immediate
              delay={0.08}
              as="h1"
              id="hobbies-title"
              className={styles.heroTitle}
              lines={[
                "Life outside",
                <>
                  of{" "}
                  <code className={styles.codeToken}>
                    <span className={styles.codePunct} aria-hidden="true">&lt;</span>
                    code
                    <span className={styles.codePunct} aria-hidden="true">/&gt;</span>
                  </code>
                  .
                </>,
              ]}
            />
          </div>

          <div className={`${styles.heroSide} rise`} style={{ "--delay": "0.34s" } as React.CSSProperties}>
            <p className={styles.heroLead}>
              Yankees baseball, Pokémon and sports cards, records on repeat,
              and building sites for local businesses.
            </p>
            <nav aria-label="Hobbies sections">
              <ul className={styles.heroIndex}>
                <li>
                  <a href="#baseball">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="8" cy="8" r="6.25" />
                      <path d="M4.2 3.3c1.6 1.2 2.4 2.8 2.4 4.7s-.8 3.5-2.4 4.7M11.8 3.3c-1.6 1.2-2.4 2.8-2.4 4.7s.8 3.5 2.4 4.7" />
                    </svg>
                    Baseball
                  </a>
                </li>
                <li>
                  <a href="#collecting">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <rect x="4.5" y="2" width="8.5" height="11" rx="1.2" />
                      <path d="M2.75 4.75v8.25c0 .7.55 1.25 1.25 1.25h6.5" />
                      <path d="M8.75 5.2l.65 1.45 1.45.65-1.45.65-.65 1.45-.65-1.45-1.45-.65 1.45-.65z" fill="currentColor" stroke="none" />
                    </svg>
                    Collecting
                  </a>
                </li>
                <li>
                  <a href="#music">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="8" cy="8" r="6.25" />
                      <circle cx="8" cy="8" r="2.2" />
                      <circle cx="8" cy="8" r="0.65" fill="currentColor" stroke="none" />
                      <path d="M4.6 5.4a4.3 4.3 0 0 1 2.6-1.5" />
                    </svg>
                    Music
                  </a>
                </li>
                <li>
                  <a href="#freelancing">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <rect x="1.75" y="2.75" width="12.5" height="10.5" rx="1.4" />
                      <path d="M1.75 6h12.5M6.4 8.2L4.9 9.6 6.4 11m3.2-2.8l1.5 1.4-1.5 1.4" />
                    </svg>
                    Freelancing
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <a href="#baseball" className={`${styles.scrollCue} rise`} style={{ "--delay": "0.48s" } as React.CSSProperties}>
          <span>Scroll to explore</span>
          <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section id="baseball" className={styles.baseball} aria-labelledby="baseball-title">
        <div className="container-site">
          <Reveal>
            <div className={styles.sectionLabel}><span>01</span><span>Baseball</span><span>New York</span></div>
          </Reveal>
          <div className={styles.baseballMedia}>
            <div className={styles.umpCam} aria-hidden="true">
              <video
                className={styles.umpCamVideo}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                disablePictureInPicture
                poster="/hobbies/judge-ump-cam.webp"
              >
                <source src="/hobbies/judge-ump-cam.mp4" type="video/mp4" />
              </video>
            </div>
            <div className={styles.sunsetStadium}>
              <Image
                src="/hobbies/yankee-stadium-sunset.jpg"
                alt="View of the field at Yankee Stadium from behind home plate at sunset"
                fill
                sizes="(min-width: 901px) 45vw, 100vw"
              />
            </div>
          </div>
          <div className={styles.baseballLayout}>
            <Reveal className={styles.baseballCopy}>
              <p className={styles.overline}>Bronx, NY</p>
              <h2 id="baseball-title">Yankees baseball.</h2>
              <p>
                Baseball comes first: Yankees in the summer, Giants in the fall.
                Nothing beats a night game in the Bronx.
              </p>
            </Reveal>
            <Reveal delay={0.12} className={styles.stadiumPhoto}>
              <Image
                src="/hobbies/yankee-stadium.jpg"
                alt="Aerial view of Yankee Stadium lit up at night in the Bronx"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section id="collecting" className={styles.collecting} aria-labelledby="collecting-title">
        <div className={styles.holoField} aria-hidden="true" />
        <div className="container-site relative z-[1]">
          <Reveal>
            <div className={styles.sectionLabel}><span>02</span><span>Collecting</span><span>Pokémon + sports</span></div>
          </Reveal>
          <div className={styles.collectingLayout}>
            <Reveal className={styles.collectingCopy}>
              <p className={styles.overline}>Pokémon + sports</p>
              <h2 id="collecting-title">Cards worth keeping.</h2>
              <p>
                I collect Pokémon and sports cards, and sell the singles or sealed product
                I move on from. Half the fun is the artwork, and the other half is the hunt.
              </p>
            </Reveal>
            <div className={styles.cardStage} aria-label="Selected cards from Vincent’s collection">
              {cards.map((card, index) => (
                <Reveal key={card.name} delay={0.08 * index} className={styles.cardSlot}>
                  <TiltCard {...card} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="music" className={styles.music} aria-labelledby="music-title">
        <div className="container-site">
          <Reveal>
            <div className={`${styles.sectionLabel} ${styles.sectionLabelDark}`}><span>03</span><span>Music</span><span>On repeat</span></div>
          </Reveal>
          <div className={styles.musicHeader}>
            <Reveal>
              <p className={styles.overline}>Sequencing matters</p>
              <h2 id="music-title">Every good experience has rhythm.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                My rotation moves from Lorde to Fleetwood Mac to Frankie Valli. Different decades,
                same standard: a strong opening, a memorable hook, and enough space for the feeling to land.
                That sense of pacing follows me into motion, layout, and storytelling.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <RecordPlayer tracks={tracks} />
          </Reveal>
        </div>
      </section>

      <section id="freelancing" className={styles.freelance} aria-labelledby="freelance-title">
        <div className="container-site">
          <Reveal>
            <div className={styles.sectionLabel}><span>04</span><span>Freelancing</span><span>Real businesses</span></div>
          </Reveal>
          <div className={styles.freelanceIntro}>
            <Reveal>
              <p className={styles.overline}>The hobby that became work</p>
              <h2 id="freelance-title">I like making the pitch as much as making the product.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Freelancing lets me combine design, development, sales, and empathy. I notice a business problem,
                explain a better version, build it, and leave the owner with something they can actually use.
              </p>
              <ol className={styles.process} aria-label="Freelance process">
                <li><span>01</span>Notice</li><li><span>02</span>Pitch</li><li><span>03</span>Build</li><li><span>04</span>Hand off</li>
              </ol>
            </Reveal>
          </div>
          <div className={styles.clientGrid}>
            {clients.map((client, index) => (
              <Reveal key={client.name} delay={index * 0.07}>
                <Link href={client.href} className={styles.clientCard}>
                  <div className={styles.clientImage}><Image src={client.image} alt="" fill sizes="(min-width: 900px) 33vw, 100vw" /></div>
                  <div><strong>{client.name}</strong><span>{client.detail}</span></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.connection} aria-labelledby="connection-title">
        <div className="container-site">
          <Reveal>
            <p className={styles.overline}>The connective tissue</p>
            <h2 id="connection-title">Different interests.<br />The same instincts.</h2>
          </Reveal>
          <div className={styles.principleGrid}>
            {principles.map(([title, text], index) => (
              <Reveal key={title} delay={index * 0.06}>
                <article><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></article>
              </Reveal>
            ))}
          </div>
          <Reveal className={styles.closingBand}>
            <p>This is what I bring back to the screen.</p>
            <Link href="/projects">See it in the work</Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
