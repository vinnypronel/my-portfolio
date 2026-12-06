"use client";

/**
 * The listening room lives here so the audio survives navigation.
 *
 * RecordPlayer is mounted once by MusicProvider, which the root layout wraps
 * around <main>: its <audio> element and the floating now-playing widget stay
 * alive from page to page. RecordRoom, on the hobbies page, is only the target
 * the player portals its scene into, registered through this context.
 *
 * Track data recovered from the previous in-page list; nothing invented.
 */

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { RecordPlayer, type Track } from "./RecordPlayer";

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
  {
    title: "Avian",
    artist: "Mac Miller",
    duration: "3:18",
    art: "/about/art-avian.webp",
    spotifyId: "3P0mZWUWThSofCgvC9ZJYH",
    streamUrl: "https://music.apple.com/us/album/avian/1848241290?i=1848241624",
    streamLabel: "Apple Music clean version",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/17/a8/ce/17a8ce73-bed1-6002-51b7-0898aa0478fb/mzaf_9315575015202989489.plus.aac.p.m4a",
  },
  {
    title: "Alternative Outro (Clean)",
    artist: "LUCKI",
    duration: "4:55",
    art: "/about/art-alternative-outro.webp",
    spotifyId: "0ZFQxmNIOj03o7OMaiPcVX",
    streamUrl: "https://www.youtube.com/watch?v=UAnHHM-RwQg",
    streamLabel: "YouTube clean edit",
  },
  {
    title: "Sweet Boy",
    artist: "Malcolm Todd",
    duration: "3:00",
    art: "/about/art-sweet-boy.webp",
    spotifyId: "59c2xv2kMzYM6HR9oY6BIa",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/d0/82/2e/d0822e13-ca65-5354-fdc3-752f9e436d24/mzaf_13310718639918742988.plus.aac.p.m4a",
  },
  {
    title: "drive ME crazy! (Clean)",
    artist: "Lil Yachty",
    duration: "3:50",
    art: "/about/art-drive-me-crazy.webp",
    spotifyId: "6luBKkFUt5wTwz7hpLhp12",
    streamUrl: "https://music.apple.com/us/album/drive-me-crazy-feat-diana-gordon/1669139852?i=1669140193",
    streamLabel: "Apple Music clean version",
    previewUrl:
      "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/41/99/5f/41995fea-361a-f337-2407-1fccaab4e32e/mzaf_4542021973554561510.plus.aac.p.m4a",
  },
];

type MusicRoom = {
  room: HTMLElement | null;
  setRoom: (el: HTMLElement | null) => void;
};

const MusicRoomContext = createContext<MusicRoom>({ room: null, setRoom: () => {} });

export function MusicProvider({ children }: { children: ReactNode }) {
  const [room, setRoom] = useState<HTMLElement | null>(null);
  const value = useMemo(() => ({ room, setRoom }), [room]);
  return (
    <MusicRoomContext.Provider value={value}>
      {children}
      <RecordPlayer tracks={tracks} room={room} />
    </MusicRoomContext.Provider>
  );
}

/** The stage on the hobbies page that the player portals itself into. */
export function RecordRoom() {
  const { setRoom } = useContext(MusicRoomContext);
  return <div ref={setRoom} className="relative h-full w-full" />;
}
