"use client";
import { useEffect, useRef } from "react";

export default function MusicPlayer({ playTrigger }: { playTrigger: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (playTrigger && audioRef.current) {
      audioRef.current.play().catch(e => console.log("Browser blocked autoplay"));
    }
  }, [playTrigger]);

  return (
    <audio ref={audioRef} src="/audio/bgmusic.mp3" loop />
  );
}