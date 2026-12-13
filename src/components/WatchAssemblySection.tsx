import Reveal from "./Reveal";

export default function WatchAssemblySection() {
  return (
    <section
      id="assembly"
      className="relative py-24 sm:py-32 lg:py-36 bg-[#0b0c0e] text-white overflow-hidden"
      aria-label="Anatomy of a Timepiece"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Restrained Flagship Maison Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#c9a96e] mb-3">
            Watchmaking Exhibition
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] text-white">
            Anatomy of a Timepiece
          </h2>
        </Reveal>

        {/* Pure Frameless Cinema Stage — Zero Media-Player Buttons */}
        <Reveal delayMs={100}>
          <div className="relative w-full aspect-square sm:aspect-[16/9] max-h-[700px] bg-[#060709] border border-white/10 overflow-hidden shadow-2xl">
            <video
              src="/videos/watch-assembly-midair.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="w-full h-full object-cover object-center"
            />

            {/* Radial & Edge Obsidian Blending */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at center, transparent 52%, rgba(6,7,9,0.82) 100%)",
              }}
            />

            {/* Subtle Museum Plaque */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 px-6 sm:px-8 py-5 bg-gradient-to-t from-[#060709] via-[#060709]/65 to-transparent flex items-center justify-between text-[11px] tracking-[0.22em] uppercase">
              <span className="text-[#e2c78c]">18K Champagne Gold · Fluted Bezel</span>
              <span className="text-white/60">Caliber VJ-01 · 284 Components</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
