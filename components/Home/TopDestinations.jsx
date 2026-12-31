'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

const cldCard = (url) =>
  url.replace('/image/upload/', '/image/upload/f_auto,q_auto,w_520,h_390,c_fill/');

const leftDestinations = [
  {
    name: 'UK',
    slug: 'uk',
    image: cldCard('https://res.cloudinary.com/eikgki2a/image/upload/v1790672799/13dreams/destinations/study_in_uk.jpg'),
    alt: 'Study in UK for Indian students',
  },
  {
    name: 'USA',
    slug: 'usa',
    image: cldCard('https://res.cloudinary.com/eikgki2a/image/upload/v1790672800/13dreams/destinations/study_in_usa.jpg'),
    alt: 'Study in USA for Indian students',
  },
  {
    name: 'Canada',
    slug: 'canada',
    image: cldCard('https://res.cloudinary.com/eikgki2a/image/upload/v1790672798/13dreams/destinations/study_in_canada.jpg'),
    alt: 'Study in Canada for Indian students',
  },
  {
    name: 'Australia',
    slug: 'australia',
    image: cldCard('https://res.cloudinary.com/eikgki2a/image/upload/v1790672763/13dreams/destinations/study_in_australia.jpg'),
    alt: 'Study in Australia for Indian students',
  },
  {
    name: 'Germany',
    slug: 'germany',
    image: cldCard('https://res.cloudinary.com/eikgki2a/image/upload/v1790672801/13dreams/destinations/study_in_germany.jpg'),
    alt: 'Study in Germany for Indian students',
  },
  {
    name: 'Netherlands',
    slug: 'netherlands',
    image: cldCard('https://res.cloudinary.com/eikgki2a/image/upload/v1790672804/13dreams/destinations/study_in_netherlands.jpg'),
    alt: 'Study in Netherlands for Indian students',
  },
];

const rightDestinations = [
  {
    name: 'Singapore',
    slug: 'singapore',
    image: cldCard('https://res.cloudinary.com/eikgki2a/image/upload/v1790672803/13dreams/destinations/study_in_singapore.jpg'),
    alt: 'Study in Singapore for Indian students',
  },
  {
    name: 'New Zealand',
    slug: 'new-zealand',
    image: cldCard('https://res.cloudinary.com/eikgki2a/image/upload/v1790672801/13dreams/destinations/study_in_new_zealand.jpg'),
    alt: 'Study in New Zealand for Indian students',
  },
  {
    name: 'Switzerland',
    slug: 'switzerland',
    image: cldCard('https://res.cloudinary.com/eikgki2a/image/upload/v1790672806/13dreams/destinations/study_in_switzerland.jpg'),
    alt: 'Study in Switzerland for Indian students',
  },
  {
    name: 'Ireland',
    slug: 'ireland',
    image: cldCard('https://res.cloudinary.com/eikgki2a/image/upload/v1790672805/13dreams/destinations/study_in_ireland.jpg'),
    alt: 'Study in Ireland for Indian students',
  },
  {
    name: 'Malta',
    slug: 'malta',
    image: cldCard('https://res.cloudinary.com/eikgki2a/image/upload/v1790672802/13dreams/destinations/study_in_malta.jpg'),
    alt: 'Study in Malta for Indian students',
  },
];

const allDestinations = [...leftDestinations, ...rightDestinations];

export default function TopDestinations() {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    let animationFrameId = null;
    let isRunning = true;
    let leftY = 0;
    let rightY = 0;
    let targetScrollVelocity = 0;
    let currentScrollVelocity = 0;
    let lastWindowScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
    let leftHalfHeight = 0;
    let rightHalfHeight = 0;

    const measureHeights = () => {
      if (leftColRef.current) {
        leftHalfHeight = leftColRef.current.scrollHeight / 2;
      }
      if (rightColRef.current) {
        rightHalfHeight = rightColRef.current.scrollHeight / 2;
      }
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastWindowScrollY;
      lastWindowScrollY = currentY;
      // Scroll momentum impulse: adds to the glide speed in the same direction
      targetScrollVelocity += delta * 0.35;
    };

    const renderLoop = () => {
      if (!isRunning) return;

      if (leftHalfHeight === 0 || rightHalfHeight === 0) {
        measureHeights();
      }

      // Smooth decay of scroll velocity with organic lerp
      currentScrollVelocity += (targetScrollVelocity - currentScrollVelocity) * 0.1;
      targetScrollVelocity *= 0.88;

      // Base continuous gentle glide speed (pauses on card hover)
      const baseSpeed = isHoveredRef.current ? 0 : 0.75;
      const effectiveSpeed = baseSpeed + currentScrollVelocity;

      const leftCol = leftColRef.current;
      const rightCol = rightColRef.current;

      if (leftCol && rightCol && leftHalfHeight > 0 && rightHalfHeight > 0) {
        // Left Column glides UP (-Y)
        leftY += effectiveSpeed;
        while (leftY >= leftHalfHeight) leftY -= leftHalfHeight;
        while (leftY < 0) leftY += leftHalfHeight;

        // Right Column glides DOWN (+Y)
        rightY += effectiveSpeed;
        while (rightY >= rightHalfHeight) rightY -= rightHalfHeight;
        while (rightY < 0) rightY += rightHalfHeight;

        leftCol.style.transform = `translate3d(0px, ${(-leftY).toFixed(2)}px, 0px)`;
        // For right column moving down, wrap seamlessly from -rightHalfHeight to 0
        const rightYPos = -rightHalfHeight + rightY;
        rightCol.style.transform = `translate3d(0px, ${rightYPos.toFixed(2)}px, 0px)`;
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };

    measureHeights();
    const timeoutId = setTimeout(measureHeights, 300);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measureHeights, { passive: true });
    renderLoop();

    return () => {
      isRunning = false;
      clearTimeout(timeoutId);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measureHeights);
    };
  }, []);

  return (
    <section className="py-14 md:py-20 bg-white overflow-hidden" ref={sectionRef}>
      {/* ── Increased Width Wrapper (max-w-[1440px]) ── */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Outer 13 Dreams Theme Obsidian & Deep Crimson Luxury Container ── */}
        <div
          className="relative w-full rounded-[40px] md:rounded-[56px] overflow-hidden shadow-2xl shadow-red-950/20 border border-red-500/20 md:min-h-[760px]"
          style={{
            background: 'linear-gradient(145deg, #111418 0%, #1f0a0e 40%, #2e0911 75%, #0c0e11 100%)',
          }}
        >
          {/* Ambient Lighting Orbs */}
          <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-red-600/20 blur-[130px] pointer-events-none" />
          <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-red-500/20 blur-[130px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-rose-600/10 blur-[140px] pointer-events-none" />

          {/* ── Desktop & Tablet 3-Column Layout ── */}
          <div className="relative z-10 hidden md:flex items-center justify-between h-[780px] lg:h-[820px] px-6 lg:px-12 gap-6 lg:gap-10">
            {/* ── Left Column: Infinite Seamless Glide UP with Scroll Momentum ── */}
            <div
              className="w-[31%] lg:w-[29%] flex-shrink-0 h-full overflow-hidden"
              onMouseEnter={() => { isHoveredRef.current = true; }}
              onMouseLeave={() => { isHoveredRef.current = false; }}
            >
              <div
                ref={leftColRef}
                className="flex flex-col gap-6 will-change-transform"
                style={{ transform: 'translate3d(0px, 0px, 0px)' }}
              >
                {[...leftDestinations, ...leftDestinations].map((dest, i) => (
                  <Link
                    key={`left-${i}`}
                    href={`/study/${dest.slug}`}
                    className="group relative block w-full h-[240px] lg:h-[260px] rounded-[30px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex-shrink-0 border-2 border-white/20 hover:border-red-500/90 bg-slate-900"
                  >
                    <img
                      src={dest.image}
                      alt={dest.alt}
                      width={520}
                      height={390}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center brightness-[0.88] group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Centered Text Only */}
                    <div className="absolute inset-0 flex items-center justify-center p-4 bg-black/20 group-hover:bg-black/10 transition-colors">
                      <span className="text-white font-extrabold text-2xl lg:text-3xl tracking-wider uppercase text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] select-none">
                        {dest.name}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* ── Center Column: Fixed Center Content with Ample Bottom Padding ── */}
            <div className="w-[38%] lg:w-[42%] text-center text-white px-2 lg:px-6 flex flex-col items-center justify-center my-auto pt-8 pb-12">
              <h2 className="text-3xl lg:text-[46px] font-bold leading-[1.18] text-white tracking-tight">
                Your <strong className="font-extrabold text-white">Dream Study</strong>{' '}
                <span className="relative inline-block whitespace-nowrap font-extrabold">
                  Destination
                  {/* Curved Red Highlighter Underline */}
                  <svg
                    className="absolute -bottom-2.5 left-0 w-full h-3 text-red-500"
                    viewBox="0 0 100 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M2 14C32 4 72 4 98 13"
                      stroke="#ef4444"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{' '}
                Awaits
              </h2>

              {/* Feature Highlights Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6 max-w-md">
                <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/10 text-white border border-white/15 flex items-center gap-1.5">
                  <i className="fa-solid fa-check text-red-500"></i> 300+ Partner Universities
                </span>
                <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/10 text-white border border-white/15 flex items-center gap-1.5">
                  <i className="fa-solid fa-check text-red-500"></i> 5,000+ Visa Holders
                </span>
                <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/10 text-white border border-white/15 flex items-center gap-1.5">
                  <i className="fa-solid fa-check text-red-500"></i> 100% Free Guidance
                </span>
              </div>

              {/* View More Button with Theme Red Hover and Extra Bottom Clearance */}
              <div className="mt-8 pb-3">
                <Link
                  href="/countries"
                  className="group inline-flex items-center gap-3 px-10 py-4 rounded-xl border-2 border-white text-white font-bold text-sm lg:text-base bg-transparent hover:bg-red-600 hover:border-red-600 active:bg-red-700 active:scale-95 transition-all duration-300 shadow-lg hover:shadow-red-600/40"
                  style={{ color: '#ffffff' }}
                >
                  <span style={{ color: '#ffffff' }}>View more</span>
                  <i
                    className="fa-solid fa-arrow-right text-xs transition-transform duration-300 group-hover:translate-x-1.5"
                    style={{ color: '#ffffff' }}
                  ></i>
                </Link>
              </div>
            </div>

            {/* ── Right Column: Infinite Seamless Glide DOWN with Scroll Momentum ── */}
            <div
              className="w-[31%] lg:w-[29%] flex-shrink-0 h-full overflow-hidden"
              onMouseEnter={() => { isHoveredRef.current = true; }}
              onMouseLeave={() => { isHoveredRef.current = false; }}
            >
              <div
                ref={rightColRef}
                className="flex flex-col gap-6 will-change-transform"
                style={{ transform: 'translate3d(0px, 0px, 0px)' }}
              >
                {[...rightDestinations, ...rightDestinations].map((dest, i) => (
                  <Link
                    key={`right-${i}`}
                    href={`/study/${dest.slug}`}
                    className="group relative block w-full h-[240px] lg:h-[260px] rounded-[30px] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex-shrink-0 border-2 border-white/20 hover:border-red-500/90 bg-slate-900"
                  >
                    <img
                      src={dest.image}
                      alt={dest.alt}
                      width={520}
                      height={390}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center brightness-[0.88] group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Centered Text Only */}
                    <div className="absolute inset-0 flex items-center justify-center p-4 bg-black/20 group-hover:bg-black/10 transition-colors">
                      <span className="text-white font-extrabold text-2xl lg:text-3xl tracking-wider uppercase text-center drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] select-none">
                        {dest.name}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* ── Mobile Layout (< 768px) with Generous Bottom Padding ── */}
          <div className="md:hidden p-7 pb-12 text-center text-white flex flex-col items-center">
            <h2 className="text-2xl sm:text-3xl font-bold leading-tight">
              Your <strong className="font-extrabold text-white">Dream Study</strong>{' '}
              <span className="relative inline-block font-extrabold">
                Destination
                <svg
                  className="absolute -bottom-2 left-0 w-full h-2.5 text-red-500"
                  viewBox="0 0 100 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 14C32 4 72 4 98 13"
                    stroke="#ef4444"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              Awaits
            </h2>

            {/* Mobile Cards Grid - Showing All 11 Countries */}
            <div className="w-full mt-6 grid grid-cols-2 gap-3.5">
              {allDestinations.map((dest, i) => (
                <Link
                  key={dest.slug || i}
                  href={`/study/${dest.slug}`}
                  className={`group relative block rounded-2xl overflow-hidden shadow-md border border-white/20 hover:border-red-500 transition-all active:scale-[0.98] ${
                    i === 0 ? 'col-span-2 h-44' : 'h-36 sm:h-40'
                  }`}
                >
                  <img
                    src={dest.image}
                    alt={dest.alt}
                    width={520}
                    height={390}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover brightness-[0.88] group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Centered Text Only */}
                  <div className="absolute inset-0 flex items-center justify-center p-2 bg-black/25 group-hover:bg-black/15 transition-colors">
                    <span className="text-white font-extrabold text-base sm:text-lg tracking-wider uppercase text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] select-none">
                      {dest.name}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 pb-2">
              <Link
                href="/countries"
                className="inline-flex items-center gap-2 px-9 py-3.5 rounded-xl border-2 border-white text-white font-bold text-xs bg-transparent hover:bg-red-600 hover:border-red-600 active:scale-95 transition-all shadow-md hover:shadow-red-600/40"
                style={{ color: '#ffffff' }}
              >
                <span style={{ color: '#ffffff' }}>View more</span>
                <i className="fa-solid fa-arrow-right text-[11px]" style={{ color: '#ffffff' }}></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
