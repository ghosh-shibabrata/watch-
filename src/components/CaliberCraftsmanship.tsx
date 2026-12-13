import Image from "next/image";
import Reveal from "./Reveal";

const STANDARDS = [
  {
    title: "Superlative Chronometry",
    metric: "-2 / +4 sec/day",
    desc: "Cased movements undergo 336 hours of five-position and thermal certification across our Geneva and Mumbai horological laboratories.",
  },
  {
    title: "In-House Caliber VJ-01",
    metric: "284 Components · 29 Jewels",
    desc: "Hand-beveled German silver bridges, Côtes de Genève striping, and twin coaxial barrels delivering 72 hours of continuous autonomy.",
  },
  {
    title: "Grade-5 Titanium & 18k Gold",
    metric: "100M Pressure Seal",
    desc: "Monobloc cases machined from solid aerospace billets and sealed via twin-gasket fluted crowns.",
  },
  {
    title: "Five-Year International Guarantee",
    metric: "Global Salon Network",
    desc: "Every numbered timepiece carries a five-year mechanical warranty serviced by master watchmakers in Mumbai, New Delhi, Bengaluru, and Geneva.",
  },
];

export default function CaliberCraftsmanship() {
  return (
    <section
      id="caliber"
      className="bg-[#006039] text-white py-28 sm:py-36 lg:py-40"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        {/* Macro Movement Portrait */}
        <Reveal className="lg:col-span-6">
          <div className="relative aspect-square overflow-hidden bg-[#0a0b0d] shadow-2xl">
            <Image
              src="/images/caliber-macro.jpg"
              alt="Caliber VJ-01 open-caseback mechanical movement with hand-beveled gold bridges"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        {/* Rolex-style Emerald Manufacture Ledger */}
        <Reveal delayMs={120} className="lg:col-span-6">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase text-[#e2c78c]">
            Manufacture &amp; Savoir-Faire
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-white mt-3 leading-tight">
            Perpetual Mechanical Mastery
          </h2>
          <p className="mt-4 text-base text-white/80 font-light leading-relaxed">
            Built as an enduring global horological institution—where every
            bridge, jewel chaton, and escapement wheel is finished by hand to
            outlive generations.
          </p>

          <div className="mt-10 divide-y divide-white/20 border-y border-white/20">
            {STANDARDS.map((item) => (
              <div key={item.title} className="py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#e2c78c] shrink-0">
                    {item.metric}
                  </span>
                </div>
                <p className="mt-2 text-sm text-white/75 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
