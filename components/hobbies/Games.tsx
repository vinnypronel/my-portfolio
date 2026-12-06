import Image from "next/image";
import { Claptrap } from "./Claptrap";
import styles from "./games.module.css";

const games = [
  ["Pokémon Emerald", "pokemon-emerald"],
  ["The Binding of Isaac: Rebirth", "the-binding-of-isaac"],
  ["Call of Duty: Black Ops II", "call-of-duty"],
  ["Borderlands 2 Game of the Year Edition", "borderlands-2"],
];

export function Games() {
  return (
    <section id="games" aria-labelledby="games-title" className={styles.games}>
      <div className={`container-site ${styles.layout}`}>
        <div>
          <p className={styles.label}>Video games</p>
          <h2 id="games-title">It started with <em>curiosity.</em></h2>
          <p className={styles.story}>
            Pokémon Emerald was the first game I ever played. I was a kid then, but
            I was already fascinated by how a small cartridge could hold an entire world.
            That curiosity stayed with me as I grew up, from The Binding of Isaac and Call of Duty
            to Borderlands 2—and eventually into the technology, design, and code behind the things I use every day.
          </p>
          <ol className={styles.cases} aria-label="Games I grew up playing">
            {games.map(([title, slug]) => (
              <li key={slug} className={styles.game}>
                <Image src={`/hobbies/games/${slug}.webp`} alt={title} width={400} height={600}
                  sizes="(max-width: 540px) 42vw, (max-width: 940px) 22vw, 15vw" />
              </li>
            ))}
          </ol>
        </div>
        <Claptrap />
      </div>
    </section>
  );
}
