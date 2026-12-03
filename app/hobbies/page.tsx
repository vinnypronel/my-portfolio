import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { TiltCard } from "@/components/about/TiltCard";
import { RecordPlayer, type Track } from "@/components/hobbies/RecordPlayer";
import { Reveal, RevealLines } from "@/components/Reveal";
import { AmbientVideo } from "@/components/video/AmbientVideo";
import styles from "./hobbies.module.css";

export const metadata: Metadata = {
  title: "Hobbies & Interests",
  description:
    "Baseball, collecting Pokémon and sports cards, music on repeat, and visual design.",
  alternates: { canonical: "/hobbies" },
  openGraph: {
    title: "Hobbies & Interests · Vincent Pronel",
    description:
      "Yankees baseball, Pokémon and sports cards, music on repeat, and visual design.",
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
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/74/c2/46/74c24675-7cdd-d09e-b39c-223a2881686d/mzaf_13266583961202843842.plus.aac.p.m4a",
  },
  {
    title: "Semi-Charmed Life",
    artist: "Third Eye Blind",
    duration: "4:28",
    art: "/about/art-semi-charmed-life.jpg",
    spotifyId: "42et6fnHCw1HIPSrdPprMl",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d2/cc/8f/d2cc8f6e-34cd-2bed-40ee-ce88d1abef67/mzaf_17781769716708632611.plus.aac.p.m4a",
  },
  {
    title: "Landslide",
    artist: "Fleetwood Mac",
    duration: "3:19",
    art: "/about/art-landslide.jpg",
    spotifyId: "5ihS6UUlyQAfmp48eSkxuQ",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/c3/ef/3a/c3ef3af9-c1bd-6c59-8c43-b5ca5398b928/mzaf_7314623142360207399.plus.aac.p.m4a",
  },
  {
    title: "We Are the People",
    artist: "Empire of the Sun",
    duration: "4:27",
    art: "/about/art-we-are-the-people.jpg",
    spotifyId: "3zEN0ii6s4DHHBpnTp3RP7",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/2f/e8/87/2fe887e4-4bb7-161b-86b2-227bfd8e6fa5/mzaf_17662569943770409881.plus.aac.p.m4a",
  },
  {
    title: "Vienna",
    artist: "Billy Joel",
    duration: "3:33",
    art: "/about/art-vienna.jpg",
    spotifyId: "7gREIuHognJFspylIDJ94p",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e8/d2/03/e8d203cc-ce97-278b-5abb-c6de33d36d37/mzaf_5153648922176185845.plus.aac.p.m4a",
  },
  {
    title: "Can’t Take My Eyes Off You",
    artist: "Frankie Valli",
    duration: "3:23",
    art: "/about/art-cant-take-my-eyes-off-you.jpg",
    spotifyId: "1WGWauvubSyDZYSCGqZt1k",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/7a/2e/17/7a2e1747-7e64-edf2-c29b-2c86c15011b4/mzaf_6591723009430087093.plus.aac.p.m4a",
  },
  {
    title: "Mice on Venus",
    artist: "C418",
    duration: "4:41",
    art: "/about/art-mice-on-venus.jpg",
    spotifyId: "5fqjfiMOFapIb8uFcxBStH",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/47/23/b1/4723b185-2024-4c19-194e-2c20d4ae96e0/mzaf_16491799506678093456.plus.aac.p.m4a",
  },
  {
    title: "Home (Music Box)",
    artist: "Toby Fox",
    duration: "2:03",
    art: "/about/art-home-music-box.jpg",
    spotifyId: "1DkjqnjgbbpT7cYL2D2ma4",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/90/c3/00/90c3002d-562b-c1e9-45eb-782badb1fca7/mzaf_10735231396308874595.plus.aac.p.m4a",
  },
];

/* PLACEHOLDER: swap these for your real picks. */
const screenPicks = [
  { label: "Anime", items: ["PLACEHOLDER title", "PLACEHOLDER title", "PLACEHOLDER title"] },
  { label: "Series", items: ["PLACEHOLDER title", "PLACEHOLDER title", "PLACEHOLDER title"] },
  { label: "Film", items: ["PLACEHOLDER title", "PLACEHOLDER title", "PLACEHOLDER title"] },
];

const designPieces = [
  {
    name: "Deaf Shark Coffee",
    detail: "Warm palette, editorial type & motion",
    image: "/projects/deaf-shark-coffee-hero.png",
    href: "/projects/deaf-shark-coffee",
  },
  {
    name: "Day’s Ice Cream",
    detail: "Nostalgic color & playful layout",
    image: "/projects/days-ice-cream-hero.png",
    href: "/projects/days-ice-cream",
  },
  {
    name: "AIO Training",
    detail: "High-contrast athletic hierarchy",
    image: "/projects/aio-training-hero.png",
    href: "/projects/aio-training",
  },
];

const principles = [
  ["The collector", "Notices condition, scarcity, provenance, and the detail everyone else skipped."],
  ["The fan", "Understands that loyalty is emotional, and that the best experiences make people feel part of something."],
  ["The listener", "Cares about pacing, contrast, sequencing, and knowing when a moment needs room to breathe."],
  ["The designer", "Sweats typography, spacing, motion, and the small visual choices that make a screen feel considered."],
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
            poster="/hobbies/pokemon-route.webp"
          >
            <source src="/hobbies/pokemon-route.mp4" type="video/mp4" />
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
                "Life outside ",
                <Fragment key="code-line">
                  of{" "}
                  <code className={styles.codeToken}>
                    <span className={styles.codePunct} aria-hidden="true">&lt;</span>
                    code
                    <span className={styles.codePunct} aria-hidden="true">/&gt;</span>
                  </code>
                  .
                </Fragment>,
              ]}
            />
          </div>

          <div className={`${styles.heroSide} rise`} style={{ "--delay": "0.34s" } as React.CSSProperties}>
            <p className={styles.heroLead}>
              <span className={styles.leadYankees}>Yankees baseball</span>,{" "}
              <span className={styles.leadHolo}>Pokémon &amp; sports cards</span>,{" "}
              <span className={styles.leadSerif}>records on repeat</span>,{" "}
              <span className={styles.leadCraft}>visual design</span>, and{" "}
              <span className={styles.leadCinema}>stories worth staying up for</span>.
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
                  <a href="#design">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M2.5 13.5 5 6.8 11.6 2.4l2 2L9.2 11z" />
                      <path d="m8.8 4.3 2.9 2.9M2.5 13.5 6.3 9.7" />
                      <circle cx="6.7" cy="9.3" r="0.9" fill="currentColor" stroke="none" />
                    </svg>
                    Design
                  </a>
                </li>
                <li>
                  <a href="#entertainment">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <rect x="1.75" y="3.75" width="12.5" height="8.5" rx="1.1" />
                      <path d="M1.75 6.1h12.5M1.75 9.9h12.5" />
                      <path d="M6.9 7.1l2.6 1.4-2.6 1.4z" fill="currentColor" stroke="none" />
                    </svg>
                    Screen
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

          <div className={styles.baseballIntro}>
            <Reveal className={styles.baseballHeading}>
              <div className={styles.baseballCrestRow}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/hobbies/yankees-crest.svg" alt="" aria-hidden="true" className={styles.yankeesCrest} />
                <span className={styles.pinstripeTag}>Bronx, NY · Est. 1903</span>
              </div>
              <h2 id="baseball-title">Baseball comes first.</h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className={styles.baseballLede}>
                <span className={styles.wordBaseball}>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <circle cx="10" cy="10" r="8.5" fill="#fffdf7" stroke="#132448" strokeWidth="1.3" />
                    <path d="M5.2 4.1c2 1.6 3 3.6 3 5.9s-1 4.3-3 5.9M14.8 4.1c-2 1.6-3 3.6-3 5.9s1 4.3 3 5.9" fill="none" stroke="#c8102e" strokeWidth="1.4" strokeLinecap="round" strokeDasharray="1.6 2.1" />
                  </svg>
                  Baseball
                </span>{" "}
                is easily my <span className={styles.wordSerifAccent}>favorite sport</span>, and the{" "}
                <span className={styles.wordYankees}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/hobbies/yankees-ny-mark.svg" alt="" aria-hidden="true" />
                  Yankees
                </span>{" "}
                have always been my favorite team. Nothing beats the tension of a{" "}
                <span className={styles.wordBronx}>night game in the Bronx</span>, with the{" "}
                <span className={styles.wordGiants} role="img" aria-label="New York Giants">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/hobbies/giants-ny.png" alt="" aria-hidden="true" width={500} height={387} />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/hobbies/giants-giants.png" alt="" aria-hidden="true" width={500} height={193} />
                </span> taking over in the fall.
              </p>
            </Reveal>
          </div>

          <div className={styles.baseballMedia}>
            <AmbientVideo
              className={styles.umpCam}
              src="/hobbies/judge-ump-cam.mp4"
              poster="/hobbies/judge-ump-cam.webp"
            />
            <div className={styles.stadiumPhoto}>
              <Image
                src="/hobbies/yankee-stadium.jpg"
                alt="Aerial view of Yankee Stadium lit up at night in the Bronx"
                fill
                sizes="(min-width: 901px) 52vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="collecting" className={styles.collecting} aria-labelledby="collecting-title">
        <AmbientVideo
          className={styles.pikachuScene}
          src="/hobbies/pikachu-cliff.mp4"
          poster="/hobbies/pikachu-cliff-poster.webp"
          videoClassName="h-full w-full object-cover object-bottom [image-rendering:pixelated]"
        />
        <div className="container-site relative z-[1]">
          <Reveal>
            <div className={styles.sectionLabel}><span>02</span><span>Collecting</span><span>Pokémon + sports</span></div>
          </Reveal>
          <div className={styles.collectingLayout}>
            <Reveal className={styles.collectingCopy}>
              <p className={styles.overline}>Pokémon + sports</p>
              <h2 id="collecting-title">Collectibles.</h2>
              <p className={styles.collectingLede}>
                I collect {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/hobbies/pokemon-logo.png" alt="Pokémon" width={700} height={257} className={styles.wordLogo} /> and{" "}
                <span className={styles.wordChrome}>sports cards</span>, and flip the singles or{" "}
                <span className={styles.wordSealed}>sealed product</span> I move on from. Half the fun is{" "}
                <span className={styles.wordType}>the artwork</span>, and the other half is{" "}
                <span className={styles.wordHunt}>the hunt</span>.
              </p>
            </Reveal>
            <div className={styles.cardStage} aria-label="Selected cards from Vincent’s collection">
              {cards.map((card, index) => (
                <Reveal key={card.name} delay={0.08 * index} className={styles.cardSlot}>
                  <TiltCard {...card} caption={false} />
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
              <h2 id="music-title">On repeat.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className={styles.musicLede}>
                From <span className={styles.musicArtist}>Lorde</span> and{" "}
                <span className={styles.musicArtist}>Fleetwood Mac</span> to{" "}
                <span className={styles.musicArtist}>Frankie Valli</span>,{" "}
                <span className={styles.musicArtist}>C418</span>, and{" "}
                <span className={styles.musicArtist}>Toby Fox</span>. Pull any sleeve to{" "}
                <span className={styles.wordSpin}>spin it</span>.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <RecordPlayer tracks={tracks} />
          </Reveal>
        </div>
      </section>

      <section id="design" className={styles.design} aria-labelledby="design-title">
        <div className="container-site">
          <Reveal>
            <div className={styles.sectionLabel}><span>04</span><span>Design</span><span>Visual craft</span></div>
          </Reveal>
          <div className={styles.designIntro}>
            <Reveal>
              <h2 id="design-title">Designing how things feel.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              {/* Each craft word is set in the thing it names: the serif for
                  typography, a gradient for color, tracking for spacing, and
                  a slow drift for motion. */}
              <p className={styles.designLede}>
                Even away from <span className={styles.wordCode}>code</span>, I pay attention to{" "}
                <span className={styles.wordType}>typography</span>,{" "}
                <span className={styles.wordColor}>color</span>,{" "}
                <span className={styles.wordSpacing}>spacing</span>, and{" "}
                <span className={styles.wordMotion}>motion</span>.
              </p>
            </Reveal>
          </div>
          <div className={styles.designGrid}>
            {designPieces.map((piece, index) => (
              <Reveal key={piece.name} delay={index * 0.07}>
                <Link href={piece.href} className={styles.designCard}>
                  <div className={styles.designImage}><Image src={piece.image} alt="" fill sizes="(min-width: 900px) 33vw, 100vw" /></div>
                  <div><strong>{piece.name}</strong><span>{piece.detail}</span></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="entertainment" className={styles.entertainment} aria-labelledby="entertainment-title">
        <div className="container-site">
          <Reveal>
            <div className={styles.sectionLabel}><span>05</span><span>Entertainment</span><span>Screen time</span></div>
          </Reveal>
        </div>
        <Reveal>
          {/* Wide frame: the loop fades in from the cream design section above
              and out into the dark picks list below. */}
          <figure className={styles.letterbox}>
            <AmbientVideo
              className="absolute inset-0"
              src="/hobbies/naruto-horizon.mp4"
              poster="/hobbies/naruto-horizon-poster.webp"
              videoClassName={styles.letterboxImage}
            />
            <figcaption className={styles.letterboxCaption}>
              <p className={styles.overline}>Now playing</p>
              <h2 id="entertainment-title">Stories that sit with you after.</h2>
              <p>
                The ones I come back to are patient. They let{" "}
                <span className={styles.cinemaHold}>a quiet frame hold</span>, trust you to
                keep up, and <span className={styles.cinemaEarn}>earn the moment</span> they have
                been building toward the whole time.
              </p>
            </figcaption>
          </figure>
        </Reveal>
        <div className={styles.screenArea}>
        <div className="container-site">
          <div className={styles.screenLists}>
            {screenPicks.map((column) => (
              <Reveal key={column.label} className={styles.screenList}>
                <p className={styles.overline}>{column.label}</p>
                <ul>
                  {column.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
        </div>
      </section>

      <section className={styles.connection} aria-labelledby="connection-title">
        <div className="container-site">
          <Reveal>
            <h2 id="connection-title">What I bring to my work.</h2>
          </Reveal>
          <div className={styles.principleGrid}>
            {principles.map(([title, text], index) => (
              <Reveal key={title} delay={index * 0.06}>
                <article><h3>{title}</h3><p>{text}</p></article>
              </Reveal>
            ))}
          </div>
          <Reveal className={styles.closingBand}>
            <Link href="/projects">See my work</Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
