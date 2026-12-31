"use client";
/* SPDX-License-Identifier: MIT
MIT License

Copyright (c) 2026 Yugha S. (Spy UI) — original portions and modifications only

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Code-only license; third-party assets and trademark rights are excluded.
*/
// Source: Spy UI – Animated React & Next.js UI Component Library | https://spyui.online

import React from "react";
import { motion } from "framer-motion";

const neutralArt = (tone = "#64748b", accent = "#cbd5e1") =>
  "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="700" viewBox="0 0 900 700"><rect width="900" height="700" fill="${tone}"/><circle cx="680" cy="130" r="95" fill="${accent}" opacity=".6"/><path d="M0 530 260 240 450 465 630 310 900 565V700H0Z" fill="${accent}" opacity=".7"/><rect x="100" y="80" width="240" height="26" rx="13" fill="#ffffff" opacity=".35"/></svg>`);

const MARQUEE_ROWS = [
  { text: "CREATIVE DESIGN EXPERIENCE · CREATIVE DESIGN EXPERIENCE · ", reverse: false, speed: 18 },
  { text: "INNOVATION STUDIO DIGITAL ART · INNOVATION STUDIO DIGITAL ART · ", reverse: true, speed: 22, outline: true },
  { text: "DIGITAL EXPERIENCES AGENCY · DIGITAL EXPERIENCES AGENCY · ", reverse: false, speed: 16 },
];

function MarqueeRow({ text, reverse, speed, outline }: { text: string; reverse: boolean; speed: number; outline?: boolean }) {
  return (
    <div className="whitespace-nowrap flex overflow-hidden">
      <motion.div
        animate={{ x: reverse ? ["0%", "50%"] : ["0%", "-50%"] }}
        transition={{ repeat: Infinity, repeatType: "loop", duration: speed, ease: "linear" }}
        className={`flex shrink-0 text-[clamp(3rem,10vw,9rem)] font-black uppercase leading-none tracking-tighter select-none ${
          outline ? "text-transparent" : ""
        }`}
        style={outline ? { WebkitTextStroke: "1.5px currentColor" } : {}}
      >
        {/* Duplicate text for seamless loop */}
        <span>{text}{text}</span>
      </motion.div>
    </div>
  );
}

export default function TypographyMarqueeHero({ imageSrc = neutralArt("#243142","#eaab68"), rows = MARQUEE_ROWS }: { imageSrc?: string; rows?: {text: string; reverse: boolean; speed: number; outline?: boolean}[] } = {}) {
  return (
    <div className="relative h-screen w-full bg-[#DCE0D9] dark:bg-[#1C1C1C] text-[#1C1C1C] dark:text-[#DCE0D9] overflow-hidden flex flex-col font-sans">

      {/* Marquee Background — full height behind everything */}
      <div className="absolute inset-0 z-0 flex flex-col justify-between py-6 pointer-events-none opacity-[0.12] dark:opacity-[0.08]">
        {rows.map((row, i) => (
          <MarqueeRow key={i} {...row} />
        ))}
      </div>

      {/* Foreground content — centered in screen */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10 px-5 md:px-10 py-8 w-full max-w-6xl mx-auto">

        {/* Image Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, type: "spring", bounce: 0.35 }}
          className="relative w-full max-w-[280px] sm:max-w-[320px] lg:max-w-[360px] shrink-0"
        >
          <div className="w-full aspect-[4/5] bg-zinc-200 dark:bg-zinc-800 p-2.5 rounded-2xl shadow-2xl">
            <img
              src={imageSrc}
              alt="Collection showcase"
              className="w-full h-full object-cover rounded-xl"
            />
          </div>

          {/* Badge */}
          <div className="absolute -right-3 -top-3 w-16 h-16 sm:w-20 sm:h-20 bg-[#FF4500] rounded-full text-white flex items-center justify-center text-center font-bold text-[9px] sm:text-[10px] uppercase leading-tight rotate-12 shadow-xl border-[3px] border-[#DCE0D9] dark:border-[#1C1C1C]">
            New<br />Collection<br />2026
          </div>
        </motion.div>

        {/* Text Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
          className="w-full max-w-sm lg:max-w-md bg-white/85 dark:bg-black/80 backdrop-blur-xl p-7 sm:p-10 rounded-3xl text-center shadow-2xl border border-white/30 dark:border-white/10"
        >
          {/* Eyebrow */}
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 mb-4">Digital Agency · Est. 2024</p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[0.9] mb-5 text-[#1C1C1C] dark:text-[#DCE0D9]">
            Defy the<br />Ordinary
          </h2>

          <p className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 font-normal mb-8 leading-relaxed max-w-xs mx-auto">
            We build immersive digital campaigns for luxury brands that demand attention.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button className="px-6 py-3 bg-[#1C1C1C] dark:bg-white text-white dark:text-[#1C1C1C] rounded-full font-semibold uppercase tracking-widest text-xs hover:scale-105 active:scale-95 transition-transform shadow-md">
              View Case Study
            </button>
            <button className="px-6 py-3 bg-transparent border border-[#1C1C1C]/30 dark:border-white/30 text-[#1C1C1C] dark:text-white rounded-full font-semibold uppercase tracking-widest text-xs hover:scale-105 active:scale-95 transition-transform">
              Our Work
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
