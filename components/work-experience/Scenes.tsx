import styles from "./work-experience.module.css";

const mediaPath = "/work-experience/";

type SceneImageProps = {
  file: string;
  className?: string;
  alt?: string;
  eager?: boolean;
};

function SceneImage({ file, className, alt = "", eager = false }: SceneImageProps) {
  return (
    <img
      src={`${mediaPath}${file}`}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
    />
  );
}

function VideoLayer({ name, mobile }: { name: string; mobile?: string }) {
  return (
    <div className={styles.mediaLayer} data-scene-depth aria-hidden="true">
      <SceneImage file={`${name}-poster.webp`} />
      <video
        data-scene-video={`${mediaPath}${name}.mp4`}
        data-mobile-src={mobile ? `${mediaPath}${mobile}.mp4` : undefined}
        muted
        playsInline
        loop
        preload="none"
        disablePictureInPicture
        onPlaying={(event) => { event.currentTarget.dataset.playing = "true"; }}
      />
    </div>
  );
}

function DeafSharkHero() {
  return (
    <div className={styles.deafHero}>
      <div className={styles.deafCopy} data-scene-copy>
        <SceneImage file="deaf-logo.webp" className={styles.deafLogo} eager />
        <p className={styles.kicker}>Roasted in Union, New Jersey</p>
        <h2>Coffee from<br /> El Salvador,<br /><em>Roasted in Union</em></h2>
      </div>
      <div className={styles.deafProduct}>
        <div className={styles.deafProductBack} aria-hidden="true" data-scene-depth />
        <div className={styles.deafBag} data-scene-object="bag">
          <SceneImage file="deaf-bag.webp" eager />
        </div>
        <div className={styles.deafCup} data-scene-object="cup">
          <SceneImage file="deaf-matcha.webp" alt="Deaf Shark strawberry matcha" eager />
        </div>
        <div className={styles.deafArtwork}>
          <SceneImage file="deaf-artwork.png" alt="Deaf Shark coffee artwork" eager />
        </div>
        <p className={styles.deafProductLabel}>Strawberry Matcha</p>
      </div>
    </div>
  );
}

function AioHero() {
  return (
    <>
      <VideoLayer name="aio" mobile="aio-mobile" />
      <div className={styles.heroShade} aria-hidden="true" />
      <div className={styles.aioCopy} data-scene-copy>
        <SceneImage file="aio-logo.webp" className={styles.aioLogo} alt="AIO Training" />
        <h2>Build Your Athlete’s <span>Next Level</span></h2>
        <p>Sport-specific training for baseball, football, basketball, soccer, and private athlete development.</p>
      </div>
    </>
  );
}

function WicysHero() {
  return (
    <>
      <VideoLayer name="wicys" mobile="wicys-mobile" />
      <div className={styles.heroShade} aria-hidden="true" />
      <div className={styles.wicysCopy} data-scene-copy>
        <h2>
          <SceneImage file="wicys-logo.webp" alt="WiCyS" />
          <span className={styles.wicysKean}>
            <SceneImage file="wicys-kean.webp" alt="Kean" />
            <span>University</span>
          </span>
        </h2>
        <p>Women in CyberSecurity at Kean University</p>
      </div>
    </>
  );
}

function TediHero() {
  return (
    <>
      <picture className={styles.mediaLayer} data-scene-depth aria-hidden="true">
        <source media="(max-width: 680px)" srcSet={`${mediaPath}tedi-chair.webp`} />
        <SceneImage file="tedi-studio.webp" />
      </picture>
      <div className={styles.heroShade} aria-hidden="true" />
      <div className={styles.tediCopy} data-scene-copy>
        <span className={styles.tediLogo} aria-hidden="true" />
        <p className={styles.kicker}>Matawan, NJ · By appointment only</p>
        <h2>Personal private <em>cuts.</em></h2>
      </div>
    </>
  );
}

function AdzioHero() {
  return (
    <div className={styles.adzioHero}>
      <div className={styles.adzioCopy} data-scene-copy>
        <div className={styles.adzioWordmark}>
          <SceneImage file="adzio-logo.webp" />
          <span>Adzio</span>
        </div>
        <h2>Get <strong>Seen &amp;<br /> Booked</strong> <span>Every Month</span></h2>
      </div>
      <div className={styles.adzioReel} data-scene-object>
        <VideoLayer name="adzio" />
      </div>
    </div>
  );
}

function DaysHero() {
  return (
    <>
      <div className={styles.mediaLayer} data-scene-depth aria-hidden="true">
        <SceneImage file="days-background.webp" />
      </div>
      <div className={styles.heroShade} aria-hidden="true" />
      <div className={styles.daysCopy} data-scene-copy>
        <h2 data-scene-object><SceneImage file="days-logo.webp" alt="Day’s Ice Cream, since 1876" /></h2>
        <div className={styles.daysDivider} aria-hidden="true">✦</div>
        <p>Ocean Grove, New Jersey</p>
      </div>
    </>
  );
}

export const scenes = [
  {
    id: "deaf",
    project: "Deaf Shark Coffee",
    role: "Design & full-stack development",
    contribution: "Built the storefront, custom pickup ordering, and customer accounts.",
    Hero: DeafSharkHero,
    peek: { title: "Salvadoran roasts, poured fresh.", image: "deaf-pesto.webp", alt: "The chicken pesto sandwich from the Deaf Shark menu" },
  },
  {
    id: "aio",
    project: "AIO Training",
    role: "Full-stack development",
    contribution: "Built real-time scheduling, booking, and payments in two weeks.",
    Hero: AioHero,
    peek: { title: "Built for athletes and the families backing them.", image: "aio-football.webp", alt: "An athlete pushing a training sled on a football field" },
  },
  {
    id: "wicys",
    project: "WiCyS Kean",
    role: "Lead web developer",
    contribution: "Built the chapter’s event listings, photo gallery, and content editor.",
    Hero: WicysHero,
    peek: { title: "What we are working on", image: "wicys-flyer.webp", alt: "The WiCyS Kean Capture the Flag event flyer" },
  },
  {
    id: "tedi",
    project: "Tedi’s Hair Studio",
    role: "Design & development",
    contribution: "Designed the brand experience and built the gallery and booking path.",
    Hero: TediHero,
    peek: { title: "One chair in Matawan, NJ.", image: "tedi-door.webp", alt: "The entrance to Tedi’s Hair Studio" },
  },
  {
    id: "adzio",
    project: "Adzio",
    role: "Co-founder & developer",
    contribution: "Built the agency site, its GSAP sequences, and its animated button system.",
    Hero: AdzioHero,
    peek: { title: "Leading platforms. One campaign.", platforms: ["Google", "Meta", "Shopify", "Stripe"] },
  },
  {
    id: "days",
    project: "Day’s Ice Cream",
    role: "Design & full-stack development",
    contribution: "Built the public site and an editing mode the owner runs himself.",
    Hero: DaysHero,
    peek: {
      title: "A scoop of Ocean Grove.",
      image: "days-flavors.webp",
      alt: "Rows of colorful ice cream scoops",
      imageLabel: "Menu",
    },
  },
] as const;

export function ScenePeek({ peek }: { peek: (typeof scenes)[number]["peek"] }) {
  return (
    <div className={styles.peek} data-scene-peek>
      <div>
        <h3>{peek.title}</h3>
      </div>
      {"image" in peek ? (
        <div className={styles.peekArtwork}>
          <SceneImage file={peek.image} alt={peek.alt} className={styles.peekImage} />
          {"imageLabel" in peek && <span className={styles.peekImageLabel}>{peek.imageLabel}</span>}
        </div>
      ) : (
        <ul className={styles.platforms} aria-label="Platforms">
          {peek.platforms.map((platform) => <li key={platform}>{platform}</li>)}
        </ul>
      )}
    </div>
  );
}
