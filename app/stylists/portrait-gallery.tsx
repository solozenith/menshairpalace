"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { Icon } from "../icons";
import styles from "./stylists.module.css";

const photos = [
  { file: "team-portrait", position: "60% 50%", alt: "Three stylists with clippers and shears under the Men's Hair Palace sign" },
  { file: "stylist-with-shears", position: "50% 14%", alt: "Stylist in a red sweater holding her shears" },
  { file: "shears-and-clippers", position: "50% 45%", alt: "Two stylists with shears, a clipper, and a spray bottle" },
  { file: "stylist-portrait", position: "50% 8%", alt: "Smiling stylist with blonde waves and a floral arm tattoo" },
  { file: "chair-portrait", position: "50% 24%", alt: "Stylist standing alongside a teammate seated in a barber chair" },
];

export function PortraitGallery() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const rotating = playing && inView && !interacting;

  function step(direction: number) {
    const el = track.current;
    if (!el) return;
    const next = (index + direction + photos.length) % photos.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: Math.abs(next - index) > 1 ? "instant" : "auto" });
  }

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPlaying(!motion.matches);
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(track.current!);
    return () => observer.disconnect();
  }, []);

  const advance = useEffectEvent(() => step(1));
  useEffect(() => {
    if (!rotating) return;
    const timer = window.setTimeout(advance, 5000);
    return () => window.clearTimeout(timer);
  }, [index, rotating]);

  return (
    <div className={styles.gallery} role="region" aria-label="Shop portraits" aria-roledescription="carousel"
      onPointerEnter={() => setInteracting(true)} onPointerLeave={() => setInteracting(false)}
      onFocus={(event) => { if (event.target.matches(":focus-visible")) setPlaying(false); }}>
      <div ref={track} className={styles.track} aria-live={rotating ? "off" : "polite"} onScroll={({ currentTarget }) => {
        setIndex(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth));
      }}>
        {photos.map(({ file, position, alt }, i) => (
          <div className={styles.slide} key={file} role="group" aria-roledescription="slide"
            aria-label={`${i + 1} of ${photos.length}`} aria-hidden={index !== i}>
            <Image src={`/images/stylists/${file}.jpeg`} alt={alt} fill quality={85} preload={i === 0}
              style={{ objectPosition: position }} sizes="(min-width: 960px) 54vw, 100vw" />
          </div>
        ))}
      </div>
      <div className={styles.controls}>
        <div className={styles.count} aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
          <span><span style={{ width: `${100 * (index + 1) / photos.length}%` }} /></span>
          {String(photos.length).padStart(2, "0")}
        </div>
        <button type="button" aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => { setPlaying(!playing); setInteracting(false); }}>
          <Icon name={playing ? "pause" : "play"} size={18} />
        </button>
        <button className={styles.previous} type="button" onClick={() => step(-1)} aria-label="Previous photo"><Icon name="arrow" size={22} /></button>
        <button type="button" onClick={() => step(1)} aria-label="Next photo"><Icon name="arrow" size={22} /></button>
      </div>
    </div>
  );
}
