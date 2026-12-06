import { Games } from "@/components/hobbies/Games";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { TiltCard } from "@/components/about/TiltCard";
import { RecordRoom } from "@/components/hobbies/MusicProvider";
import { Reveal, RevealLines } from "@/components/Reveal";
import { AmbientVideo } from "@/components/video/AmbientVideo";
import { HeroNightSky } from "@/components/hobbies/HeroNightSky";
import { ScrollWordCarousel } from "@/components/hobbies/ScrollWordCarousel";
import styles from "./hobbies.module.css";

export const metadata: Metadata = {
  title: "Hobbies & Interests",
  description:
    "Baseball, collecting Pokémon and sports cards, and music on repeat.",
  alternates: { canonical: "/hobbies" },
  openGraph: {
    title: "Hobbies & Interests · Vincent Pronel",
    description:
      "Yankees baseball, Pokémon and sports cards, and music on repeat.",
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



const screenPicks = [
  {
    label: "Anime",
    items: [
      { title: "Naruto", cover: "/hobbies/screen-picks/naruto-shippuden.webp" },
      { title: "One Outs", cover: "/hobbies/screen-picks/one-outs.webp" },
      { title: "Yu Yu Hakusho", cover: "/hobbies/screen-picks/yu-yu-hakusho.webp" },
      { title: "Death Note", cover: "/hobbies/screen-picks/death-note.webp" },
    ],
  },
  {
    label: "Series",
    items: [
      { title: "Better Call Saul", cover: "/hobbies/screen-picks/better-call-saul.webp" },
      { title: "Breaking Bad", cover: "/hobbies/screen-picks/breaking-bad.webp" },
      { title: "Suits", cover: "/hobbies/screen-picks/suits.webp" },
      { title: "The Flash", cover: "/hobbies/screen-picks/the-flash.webp" },
    ],
  },
  {
    label: "Film",
    items: [
      { title: "Memento", cover: "/hobbies/screen-picks/memento.webp" },
      { title: "The Sixth Sense", cover: "/hobbies/screen-picks/sixth-sense.webp" },
      { title: "The Green Mile", cover: "/hobbies/screen-picks/green-mile.webp" },
      { title: "The Machinist", cover: "/hobbies/screen-picks/the-machinist.webp" },
    ],
  },
];

const screenCarouselItems = [
  screenPicks[0].items[0], screenPicks[2].items[0], screenPicks[1].items[1],
  screenPicks[0].items[2], screenPicks[1].items[2], screenPicks[0].items[1],
  screenPicks[2].items[2], screenPicks[1].items[0], screenPicks[2].items[1],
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
        <HeroNightSky className={styles.heroNight} />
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
                </Fragment>,
              ]}
            />
          </div>

          <div className={`${styles.heroSide} rise`} style={{ "--delay": "0.34s" } as React.CSSProperties}>
            <p className={styles.heroLead}>
              <span className={styles.leadYankees}>Yankees baseball</span>,{" "}
              <span className={styles.leadHolo}>Pokémon &amp; sports cards</span>,{" "}
              <span className={styles.leadSerif}>records on repeat</span>, and{" "}
              <span className={styles.leadCinema}>stories worth staying up for</span>.
            </p>
            <nav aria-label="Hobbies sections">
              <ul className={styles.heroIndex}>
                <li>
                  <a href="#games">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M4 4h8q2 0 2.5 4l.5 3q0 3-2 2l-3-2H6l-3 2q-2 1-2-2l.5-3Q2 4 4 4Z M3 8h4M5 6v4M10 7h1M12 9h1" />
                    </svg>
                    Games
                  </a>
                </li>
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

        <a href="#games" className={`${styles.scrollCue} rise`} style={{ "--delay": "0.48s" } as React.CSSProperties}>
          <span>Scroll to explore</span>
          <span aria-hidden="true">↓</span>
        </a>
      </section>

      <Games />
      <ScrollWordCarousel />

      <section id="collecting" className={styles.collecting} aria-labelledby="collecting-title">
        <AmbientVideo
          className={styles.pikachuScene}
          src="/hobbies/pikachu-cliff.mp4"
          poster="/hobbies/pikachu-cliff-poster.webp"
          videoClassName="h-full w-full object-cover object-bottom [image-rendering:pixelated]"
        />
        <div className="container-site relative z-[1]">
          <div className={styles.collectingLayout}>
            <Reveal className={styles.collectingCopy}>
              <p className={styles.overline}>Pokémon + sports</p>
              <h2 id="collecting-title">Collectibles.</h2>
              <div className={styles.collectingBody}>
                <p>
                  I collect {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/hobbies/pokemon-logo.png" alt="Pokémon" width={700} height={257} className={styles.wordLogo} /> and{" "}
                  <span className={styles.wordChrome}>sports cards</span>, mainly{" "}
                  <span className={styles.wordJudge}>Aaron Judge</span> cards and just about{" "}
                  <span className={styles.wordYankees}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/hobbies/yankees-ny-mark.svg" alt="" aria-hidden="true" />
                    every Yankee
                  </span>{" "}
                  I could and would get my hands on.
                </p>
                <p>
                  I also actively sell pieces from my collection,{" "}
                  <span className={styles.wordSealed}>sealed product</span>, and cards I don&rsquo;t
                  plan to hold long term on{" "}
                  <span className={styles.wordVinted}>Vinted</span>,{" "}
                  <span className={styles.wordEbay}>eBay</span>, and{" "}
                  <span className={styles.wordFacebook}>Facebook Marketplace</span>, averaging{" "}
                  <span className={styles.wordSealed}>8-12 orders a week</span>.
                </p>
              </div>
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

      <section id="music" className={styles.music} aria-label="Listening room">
        <div className={styles.musicRoom}>
          <p className={styles.musicLede}>
            From <span className={styles.musicArtist}>Lorde</span> and{" "}
            <span className={styles.musicArtist}>Fleetwood Mac</span> to{" "}
            <span className={styles.musicArtist}>Mac Miller</span>,{" "}
            <span className={styles.musicArtist}>LUCKI</span>,{" "}
            <span className={styles.musicArtist}>Malcolm Todd</span>,{" "}
            <span className={styles.musicArtist}>Lil Yachty</span>,{" "}
            <span className={styles.musicArtist}>Frankie Valli</span>,{" "}
            <span className={styles.musicArtist}>C418</span>, and{" "}
            <span className={styles.musicArtist}>Toby Fox</span>. Pull any sleeve to{" "}
            <span className={styles.wordSpin}>spin it</span>.
          </p>
          <div className={styles.roomStage}>
            <RecordRoom />
          </div>
        </div>
      </section>

      <section id="entertainment" className={styles.entertainment} aria-labelledby="entertainment-title">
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
        <div className={styles.screenArea}>
        <div className="container-site">
          <div className={styles.screenLists}>
            <Reveal className={styles.screenList}>
              <div className={styles.screenCategoryLists}>
                {screenPicks.map((category) => (
                  <div key={category.label}>
                    <p className={styles.overline}>{category.label}</p>
                    <ol>
                      {category.items.map((item) => <li key={item.title}>{item.title}</li>)}
                    </ol>
                  </div>
                ))}
              </div>
              <div className={styles.screenCarousel} role="list" aria-label="Anime, series, and film cover carousel" tabIndex={0}>
                <div className={styles.screenCarouselTrack}>
                  {screenCarouselItems.map((item) => (
                    <figure className={styles.screenPoster} role="listitem" key={item.title}>
                      <div className={styles.screenPosterImage}>
                        <Image src={item.cover} alt={`${item.title} cover`} fill sizes="(min-width: 901px) 12vw, 38vw" />
                      </div>
                      <figcaption>{item.title}</figcaption>
                    </figure>
                  ))}
                  {screenCarouselItems.map((item) => (
                    <figure className={styles.screenPoster} aria-hidden="true" key={`${item.title}-duplicate`}>
                      <div className={styles.screenPosterImage}>
                        <Image src={item.cover} alt="" fill sizes="(min-width: 901px) 12vw, 38vw" />
                      </div>
                      <figcaption>{item.title}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </Reveal>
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
