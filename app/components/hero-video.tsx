"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (preference.matches) element.pause();
      else void element.play().catch(() => {});
    };
    syncPlayback();
    preference.addEventListener("change", syncPlayback);
    return () => preference.removeEventListener("change", syncPlayback);
  }, []);

  function togglePlayback() {
    const element = video.current;
    if (!element) return;
    if (element.paused) void element.play().catch(() => {});
    else element.pause();
  }

  return (
    <>
      <div className="hero-media" aria-hidden="true">
        <video
          ref={video}
          className="hero-video"
          src="/white-truck-wide.mp4"
          poster="/white-truck-wide.webp"
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </div>
      <button type="button" className="hero-playback" onClick={togglePlayback}>
        {playing ? "Pause video" : "Play video"}
      </button>
    </>
  );
}
