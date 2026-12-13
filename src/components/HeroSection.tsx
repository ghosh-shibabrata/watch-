"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface HeroSectionProps {
  onOpenConcierge: () => void;
}

export default function HeroSection({ onOpenConcierge }: HeroSectionProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [cursorLight, setCursorLight] = useState({ x: 62, y: 45 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(Math.min(window.scrollY, 700));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: ny * -3.5, y: nx * 4.2 });
    setCursorLight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setCursorLight({ x: 62, y: 45 });
  };

  const scrollParallaxScale = 1 + scrollY * 0.00018;
  const scrollParallaxY = scrollY * 0.14;

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-end overflow-hidden bg-[#0a0a0b] pt-28 pb-16 sm:pb-24"
    >
      {/* 3D Interactive Locked-Aspect Hero Watch Stage (1344x756 native 16:9) */}
      <div
        className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none"
        style={{
          perspective: "1600px",
          transform: `translate3d(0, ${scrollParallaxY}px, 0) scale(${scrollParallaxScale})`,
        }}
      >
        <div
          className="relative w-[177.78vh] min-w-full h-[56.25vw] min-h-full lg:translate-x-[12%] transition-transform duration-500 ease-out"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          <div className="relative w-full h-full hero-watch-breathe">
            <Image
              src="/images/hero-watch.jpg"
              alt="Vajra Suryavanshi Openworked mechanical watch resting on dark basalt"
              fill
              priority
              sizes="100vw"
              className="object-fill opacity-90"
            />

            {/* Pixel-Locked Mechanical Overlay matching 1344x756 watch dial coordinates */}
            <svg
              viewBox="0 0 1344 756"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <defs>
                <clipPath id="heroCrystalClip">
                  <ellipse cx="676" cy="388" rx="194" ry="188" />
                </clipPath>
                <mask id="heroBezelMask">
                  <rect width="1344" height="756" fill="black" />
                  <ellipse cx="676" cy="388" rx="236" ry="230" fill="white" />
                  <ellipse cx="676" cy="388" rx="194" ry="188" fill="black" />
                </mask>
                <linearGradient id="glintBeam" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                  <stop offset="50%" stopColor="rgba(226,199,140,0.38)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>
                <linearGradient id="bezelShimmerGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                  <stop offset="45%" stopColor="rgba(255,244,214,0.45)" />
                  <stop offset="55%" stopColor="rgba(226,199,140,0.22)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </linearGradient>
                <radialGradient id="rubyGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(244,63,94,0.9)" />
                  <stop offset="60%" stopColor="rgba(201,169,110,0.35)" />
                  <stop offset="100%" stopColor="rgba(201,169,110,0)" />
                </radialGradient>
              </defs>

              {/* Rotating Specular Gold Rim Light along the 18k Champagne-Gold Bezel */}
              <g mask="url(#heroBezelMask)" style={{ mixBlendMode: "screen" }}>
                <g
                  className="hero-gear-cw"
                  style={{
                    transformOrigin: "676px 388px",
                    animationDuration: "18s",
                  }}
                >
                  <rect
                    x="410"
                    y="130"
                    width="532"
                    height="516"
                    fill="url(#bezelShimmerGrad)"
                  />
                </g>
              </g>

              {/* Subtle Outer Calibration Halo */}
              <g
                className="vernier-ring"
                style={{ transformOrigin: "676px 388px" }}
              >
                <ellipse
                  cx="676"
                  cy="388"
                  rx="248"
                  ry="240"
                  fill="none"
                  stroke="rgba(201,169,110,0.2)"
                  strokeWidth="1"
                  strokeDasharray="2 16"
                />
              </g>

              {/* Internal Mechanical Movement Animations clipped cleanly inside Sapphire Crystal */}
              <g clipPath="url(#heroCrystalClip)" style={{ mixBlendMode: "screen" }}>
                {/* 1. Upper-Left Mainspring Barrel Wheel */}
                <g className="hero-gear-cw">
                  <circle
                    cx="598"
                    cy="322"
                    r="46"
                    fill="none"
                    stroke="rgba(226,199,140,0.72)"
                    strokeWidth="5"
                    strokeDasharray="4.5 4"
                  />
                  <circle
                    cx="598"
                    cy="322"
                    r="35"
                    fill="none"
                    stroke="rgba(201,169,110,0.52)"
                    strokeWidth="1.6"
                  />
                  {[0, 60, 120].map((a) => (
                    <line
                      key={a}
                      x1="598"
                      y1="286"
                      x2="598"
                      y2="358"
                      stroke="rgba(226,199,140,0.58)"
                      strokeWidth="2.4"
                      transform={`rotate(${a} 598 322)`}
                    />
                  ))}
                  <circle cx="598" cy="322" r="8" fill="url(#rubyGlow)" />
                </g>

                {/* 2. Center Pinion Gear */}
                <g className="hero-gear-ccw">
                  <circle
                    cx="676"
                    cy="386"
                    r="31"
                    fill="none"
                    stroke="rgba(226,199,140,0.68)"
                    strokeWidth="4.2"
                    strokeDasharray="3.5 3.5"
                  />
                  {[0, 45, 90, 135].map((a) => (
                    <line
                      key={a}
                      x1="676"
                      y1="358"
                      x2="676"
                      y2="414"
                      stroke="rgba(245,243,239,0.45)"
                      strokeWidth="1.6"
                      transform={`rotate(${a} 676 386)`}
                    />
                  ))}
                </g>

                {/* 3. Lower-Left Third Wheel Gear */}
                <g className="hero-gear-fast">
                  <circle
                    cx="618"
                    cy="474"
                    r="37"
                    fill="none"
                    stroke="rgba(226,199,140,0.74)"
                    strokeWidth="4.2"
                    strokeDasharray="3.5 4"
                  />
                  {[0, 72, 144, 216, 288].map((a) => (
                    <line
                      key={a}
                      x1="618"
                      y1="474"
                      x2="618"
                      y2="440"
                      stroke="rgba(226,199,140,0.6)"
                      strokeWidth="2"
                      transform={`rotate(${a} 618 474)`}
                    />
                  ))}
                  <circle cx="618" cy="474" r="7" fill="url(#rubyGlow)" />
                </g>

                {/* 4. Free-Sprung Balance Wheel Oscillating at 4 Hz */}
                <g className="hero-balance">
                  <circle
                    cx="732"
                    cy="478"
                    r="42"
                    fill="none"
                    stroke="rgba(226,199,140,0.8)"
                    strokeWidth="4.2"
                  />
                  <line
                    x1="690"
                    y1="478"
                    x2="774"
                    y2="478"
                    stroke="rgba(245,243,239,0.62)"
                    strokeWidth="2.2"
                  />
                  <line
                    x1="732"
                    y1="436"
                    x2="732"
                    y2="520"
                    stroke="rgba(245,243,239,0.62)"
                    strokeWidth="2.2"
                  />
                  <circle
                    cx="732"
                    cy="478"
                    r="16"
                    fill="none"
                    stroke="rgba(147,197,253,0.5)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="732"
                    cy="478"
                    r="10"
                    fill="none"
                    stroke="rgba(147,197,253,0.4)"
                    strokeWidth="0.9"
                  />
                  <circle cx="732" cy="478" r="9" fill="url(#rubyGlow)" />
                </g>

                {/* 5. Upper-Right Escapement Wheel */}
                <g className="hero-gear-ccw">
                  <circle
                    cx="734"
                    cy="312"
                    r="26"
                    fill="none"
                    stroke="rgba(226,226,232,0.62)"
                    strokeWidth="3.5"
                    strokeDasharray="2.5 3.5"
                  />
                  <circle cx="734" cy="312" r="5" fill="url(#rubyGlow)" />
                </g>

                {/* 6. Sweeping Champagne-Gold Seconds Hand (28,800 vph) */}
                <g className="sweep-hand" style={{ transformOrigin: "676px 386px" }}>
                  <line
                    x1="676"
                    y1="418"
                    x2="676"
                    y2="208"
                    stroke="rgba(226,199,140,0.9)"
                    strokeWidth="2"
                  />
                  <circle
                    cx="676"
                    cy="386"
                    r="5.5"
                    fill="#e2c78c"
                    stroke="#0a0a0b"
                    strokeWidth="1.5"
                  />
                </g>

                {/* 7. Optical Sapphire Crystal Specular Sweep */}
                <rect
                  x="610"
                  y="140"
                  width="95"
                  height="520"
                  fill="url(#glintBeam)"
                  className="hero-crystal-glint"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* Dynamic Interactive Studio Rim Highlight following cursor */}
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(600px circle at ${cursorLight.x}% ${cursorLight.y}%, rgba(226,199,140,0.08), transparent 65%)`,
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/40 to-[#0a0a0b]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0b] via-[#0a0a0b]/68 lg:via-[#0a0a0b]/45 to-transparent" />
      </div>

      {/* Clean Flagship Hero Editorial Copy */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-xl">
          <p className="hero-reveal text-[11px] font-semibold tracking-[0.28em] uppercase text-[#e2c78c] mb-4">
            Suryavanshi Openworked · Geneva &amp; Mumbai
          </p>

          <h1 className="hero-reveal-delay-1 text-4xl sm:text-6xl lg:text-[4.6rem] font-semibold tracking-[-0.03em] text-white leading-[1.02]">
            A New Standard in{" "}
            <span className="text-[#e2c78c]">Mechanical</span>{" "}
            Craft.
          </h1>

          <p className="hero-reveal-delay-2 mt-5 text-base sm:text-lg text-white/80 font-light leading-relaxed">
            In-house Caliber VJ-01 in Grade-5 titanium and 18k champagne gold.
            Numbered allocations from{" "}
            <span className="text-white font-medium">₹1,38,000</span>.
          </p>

          <div className="hero-reveal-delay-2 mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#collection"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#006039] hover:bg-[#007a49] text-white text-xs font-semibold tracking-[0.16em] uppercase px-8 py-4 transition-colors shadow-lg"
            >
              Discover Collection <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href="#assembly"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/30 hover:border-white bg-black/35 backdrop-blur-md text-white text-xs font-semibold tracking-[0.16em] uppercase px-7 py-4 transition-colors"
            >
              Watch Anatomy
            </a>
            <button
              type="button"
              onClick={onOpenConcierge}
              className="hidden sm:inline-flex items-center text-xs font-medium tracking-[0.14em] uppercase text-white/75 hover:text-[#e2c78c] px-2 py-3 transition-colors cursor-pointer"
            >
              Private Salon
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
