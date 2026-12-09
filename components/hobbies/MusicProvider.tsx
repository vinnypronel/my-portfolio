"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { tracks } from "@/data/tracks";

const Player = dynamic(() => import("./RecordPlayer").then(m => m.RecordPlayer), { ssr: false });
const Room = createContext<(node: HTMLDivElement | null) => void>(() => {});

// The audio and controls survive route changes. Only the room is portaled
// into the Hobbies page, so its WebGL scene can be released on navigation.
export function MusicProvider({ children }: { children: ReactNode }) {
  const [room, setRoom] = useState<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);
  const attach = useCallback((node: HTMLDivElement | null) => {
    if (node) setStarted(true);
    setRoom(node);
  }, []);
  return <Room.Provider value={attach}>
    {children}
    {started && <Player tracks={tracks} room={room} />}
  </Room.Provider>;
}

export function RecordRoom() {
  return <div ref={useContext(Room)} />;
}
