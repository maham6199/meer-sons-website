"use client";

import Link from "next/link";
import { projects } from "./project-data";
import { useEffect, useRef, useState } from "react";

export default function CinematicHero() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const clip = video.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function syncMotion() {
      if (!clip) return;
      if (reducedMotion.matches) clip.pause();
      else clip.play().catch(() => {});
    }
    syncMotion();
    reducedMotion.addEventListener("change", syncMotion);
    return () => reducedMotion.removeEventListener("change", syncMotion);
  }, []);

  function toggleVideo() {
    const clip = video.current;
    if (!clip) return;
    if (clip.paused) clip.play().catch(() => {});
    else clip.pause();
  }

  return (
    <section aria-label="Meer Sons introduction" id="home"
      className="meer-cinematic relative isolate flex items-center overflow-hidden bg-[#141414] px-6 text-white"
      style={{backgroundImage: "linear-gradient(90deg,rgba(0,0,0,.7),rgba(0,0,0,.2)),url('/hero-poster.jpg')", backgroundSize: "cover", backgroundPosition: "center"}}>
      <video ref={video} muted loop playsInline preload="metadata" poster="/hero-poster.jpg"
        aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} src="/hero-video.mp4" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/45 to-black/5" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="meer-hero-layout mx-auto w-full max-w-7xl">
        <div className="meer-hero-copy max-w-4xl">
          <div className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[.18em] text-[#f1d18b] md:text-sm">
            <span className="h-px w-9 bg-[#d4af37]" /> ISLAMABAD & RAWALPINDI
          </div>
          <h1 className="text-pretty text-4xl font-normal leading-[1.09] tracking-tight sm:text-5xl md:text-7xl">
            Building Your Future.
            <span className="mt-2 block font-normal text-[#efca78]">Creating Lasting Value.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-100 md:text-xl">
            Real estate, construction, development and business solutions, focused on your plans for tomorrow.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/projects" className="inline-flex items-center gap-3 rounded-sm bg-[#dcc18a] px-6 py-3 font-bold text-black transition hover:bg-[#f0d18a]">Explore Projects <span aria-hidden="true">→</span></Link>
            <Link href="/contact" className="inline-flex items-center rounded-sm border border-white/80 bg-black/20 px-6 py-3 font-semibold transition hover:bg-white hover:text-black">Talk to Our Team</Link>
          </div>
        </div>
        <form className="meer-property-finder" action="/contact#inquiry" method="get">
          <div className="meer-rule"/><h2>What are you looking for?</h2>
          <label htmlFor="finder-intent">I want to</label>
          <select id="finder-intent" name="intent"><option>Buy property</option><option>Rent property</option><option>Sell property</option></select>
          <label htmlFor="finder-area">Area</label>
          <select id="finder-area" name="area"><option>All areas</option>{projects.filter(p=>!p.restricted).map(p=><option key={p.slug}>{p.name}</option>)}</select>
          <button className="meer-button meer-button-gold" type="submit">Find options <span aria-hidden="true">→</span></button>
        </form>
      </div>
      <button type="button" onClick={toggleVideo} aria-label={playing ? "Pause background video" : "Play background video"} title={playing ? "Pause video" : "Play video"} className="meer-video-toggle">{playing ? "Ⅱ" : "▶"}</button>
    </section>
  );
}
