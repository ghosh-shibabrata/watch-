"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Check, ChevronRight, X } from "lucide-react";
import { WATCHES, Watch, WatchCategory, formatInr } from "@/data/watches";
import Reveal from "./Reveal";

interface CatalogSectionProps {
  onAddToBag: (watch: Watch) => void;
  onEnquireWatch: (watch: Watch) => void;
}

const CATEGORIES: WatchCategory[] = ["All", "Skeleton", "Chronograph", "Moonphase", "GMT"];

const MAISON_METRICS = [
  { value: "284", label: "Hand-Finished Parts" },
  { value: "28,800 vph", label: "4 Hz Precision Beat" },
  { value: "72 Hours", label: "Twin-Barrel Autonomy" },
  { value: "5 Years", label: "International Guarantee" },
];

export default function CatalogSection({
  onAddToBag,
  onEnquireWatch,
}: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<WatchCategory>("All");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [activeWatch, setActiveWatch] = useState<Watch | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeWatch) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveWatch(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeWatch]);

  const filteredWatches = useMemo(() => {
    const base =
      selectedCategory === "All"
        ? [...WATCHES]
        : WATCHES.filter((w) => w.category === selectedCategory);

    if (sortBy === "price-asc") {
      return base.sort((a, b) => a.priceInr - b.priceInr);
    }
    if (sortBy === "price-desc") {
      return base.sort((a, b) => b.priceInr - a.priceInr);
    }
    return base;
  }, [selectedCategory, sortBy]);

  const handleAdd = (watch: Watch) => {
    onAddToBag(watch);
    setAddedId(watch.id);
    window.setTimeout(() => setAddedId(null), 1600);
  };

  return (
    <div id="collection" className="bg-white text-[#1a1a1a]">
      {/* Rolex-style Full-Bleed Flagship Editorial Spotlight Band */}
      <section className="relative min-h-[78vh] flex items-center justify-center overflow-hidden bg-[#0c0d0f] text-white">
        <Image
          src="/images/moonphase-watch.jpg"
          alt="Vajra Chandra Astronomical Moonphase in 18k Champagne Gold"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-72 transition-transform duration-1000 hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/35" />

        <Reveal className="relative z-10 max-w-4xl mx-auto px-6 text-center py-24">
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-[#e2c78c] mb-4">
            New Watches 2026
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
            Chandra Astronomical
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-xl mx-auto font-light">
            Crafted in solid 18k champagne gold with an aventurine-blue lunar
            phase indicator calibrated to remain true for 122 years.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setActiveWatch(WATCHES[2])}
              className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#e2c78c] text-[#111111] text-xs font-semibold tracking-[0.14em] uppercase px-7 py-3.5 transition-colors cursor-pointer"
            >
              Discover the Watch <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>
      </section>

      {/* Maison Precision Credentials Bar */}
      <div className="border-b border-[#eceae4] bg-[#faf9f6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {MAISON_METRICS.map((m) => (
            <div key={m.label}>
              <p className="text-xl sm:text-2xl font-semibold tracking-tight text-[#111111]">
                {m.value}
              </p>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#666666] mt-1">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Rolex-style Clean White Watch Finder / Collection Grid */}
      <section className="py-20 sm:py-28 lg:py-32 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#006039] mb-3">
            The Vajra Collection
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#111111]">
            Explore Our Timepieces
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#555555] font-light">
            Every Vajra watch is conceived, assembled, and tested to meet
            strict chronometric standards. Priced transparently in INR,
            inclusive of taxes.
          </p>
        </Reveal>

        {/* Clean Underline Filter Tabs & Sort */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 pb-6 mb-12 border-b border-[#e5e3dc]">
          <div className="flex flex-wrap justify-center gap-6">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`pb-2 text-xs tracking-[0.14em] uppercase transition-all cursor-pointer border-b-2 ${
                    active
                      ? "border-[#006039] text-[#006039] font-semibold"
                      : "border-transparent text-[#6b6b6b] hover:text-[#111111]"
                  }`}
                >
                  {category === "All" ? "All Models" : category}
                </button>
              );
            })}
          </div>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
            }
            aria-label="Sort watches"
            className="bg-transparent border border-[#d6d3cb] text-[#1a1a1a] text-xs tracking-[0.08em] px-4 py-2 rounded-full focus:outline-none focus:border-[#006039]"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {/* Clean Rolex Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {filteredWatches.map((watch, idx) => {
            const isAdded = addedId === watch.id;
            return (
              <Reveal key={watch.id} delayMs={idx * 70}>
                <article className="group flex flex-col">
                  <div
                    onClick={() => setActiveWatch(watch)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#0e0f12] cursor-pointer"
                  >
                    <Image
                      src={watch.image}
                      alt={`${watch.name} — ${watch.subtitle}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>

                  <div className="pt-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#006039]">
                        {watch.category} · Ref. {watch.reference}
                      </p>
                      <h3 className="text-2xl font-semibold text-[#111111] mt-1 group-hover:text-[#006039] transition-colors">
                        {watch.name}
                      </h3>
                      <p className="text-sm text-[#5a5a5a] mt-1 font-light">
                        {watch.specs.diameter}, {watch.specs.caseMaterial}
                      </p>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <p className="text-lg font-medium text-[#111111]">
                        {formatInr(watch.priceInr)}
                      </p>
                      <p className="text-[11px] text-[#777777]">Incl. GST</p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#eceae4] flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => setActiveWatch(watch)}
                      className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.12em] uppercase text-[#006039] hover:text-[#004528] cursor-pointer"
                    >
                      Discover <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAdd(watch)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#111111] hover:text-[#006039] cursor-pointer"
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#006039]" /> Added to Selection
                        </>
                      ) : (
                        <>Add to Selection</>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onEnquireWatch(watch)}
                      className="ml-auto text-xs text-[#666666] hover:text-[#111111] underline underline-offset-4 cursor-pointer"
                    >
                      Request Allocation
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Rolex-style Second Full-Width Split Spotlight */}
      <section className="grid grid-cols-1 lg:grid-cols-2 bg-[#f4f2ed]">
        <div className="relative min-h-[420px] lg:min-h-[580px] bg-[#0e0f12] overflow-hidden">
          <Image
            src="/images/chronograph-watch.jpg"
            alt="Deccan Tri-Compax Column-Wheel Chronograph"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover hover:scale-[1.03] transition-transform duration-700"
          />
        </div>
        <Reveal className="flex flex-col justify-center px-8 py-16 sm:px-14 lg:px-20">
          <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#006039]">
            The Chronograph
          </p>
          <h3 className="text-3xl sm:text-4xl font-semibold text-[#111111] mt-3 leading-tight">
            Deccan Tri-Compax
          </h3>
          <p className="mt-4 text-base text-[#4f4f4f] font-light leading-relaxed max-w-md">
            Built around a column-wheel clutch mechanism with a midnight-indigo
            sunray dial and steel tachymeter scale calibrated for precision
            elapsed-time measurement.
          </p>
          <p className="mt-4 text-sm font-medium text-[#111111]">
            {formatInr(WATCHES[1].priceInr)}{" "}
            <span className="text-[#6b6b6b] font-normal">
              · Ref. {WATCHES[1].reference}
            </span>
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={() => setActiveWatch(WATCHES[1])}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#006039] hover:bg-[#004b2c] text-white text-xs font-semibold tracking-[0.14em] uppercase px-7 py-3.5 transition-colors cursor-pointer"
            >
              Configure &amp; Details <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>
      </section>

      {/* Clean White Horological Specification Modal */}
      {activeWatch && (
        <div
          className="fixed inset-0 z-[110] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeWatch.name} Specifications`}
          onClick={() => setActiveWatch(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white text-[#1a1a1a] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveWatch(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/10 hover:bg-black/20 text-[#111111] cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 relative min-h-[280px] bg-[#0e0f12]">
                <Image
                  src={activeWatch.image}
                  alt={activeWatch.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              <div className="md:col-span-7 p-7 sm:p-9">
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#006039]">
                  Ref. {activeWatch.reference} · {activeWatch.edition}
                </p>
                <h3 className="text-2xl font-semibold text-[#111111] mt-1">
                  {activeWatch.name}
                </h3>
                <p className="text-lg font-medium text-[#111111] mt-2">
                  {formatInr(activeWatch.priceInr)}{" "}
                  <span className="text-xs text-[#666666] font-normal">
                    (Incl. all taxes)
                  </span>
                </p>

                <dl className="mt-6 divide-y divide-[#eceae4] text-xs">
                  {Object.entries({
                    Movement: activeWatch.specs.caliber,
                    Case: activeWatch.specs.caseMaterial,
                    Diameter: `${activeWatch.specs.diameter} × ${activeWatch.specs.thickness}`,
                    "Power Reserve": activeWatch.specs.powerReserve,
                    Waterproofness: activeWatch.specs.waterResistance,
                    Crystal: activeWatch.specs.crystal,
                    Bracelet: activeWatch.specs.strap,
                  }).map(([label, val]) => (
                    <div key={label} className="py-2.5 flex justify-between gap-4">
                      <dt className="uppercase tracking-[0.1em] text-[#707070] shrink-0">
                        {label}
                      </dt>
                      <dd className="text-right text-[#111111] font-medium">
                        {val}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      handleAdd(activeWatch);
                      setActiveWatch(null);
                    }}
                    className="flex-1 rounded-full bg-[#006039] hover:bg-[#004b2c] text-white text-xs font-semibold tracking-[0.14em] uppercase py-3.5 cursor-pointer"
                  >
                    Add to Selection
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const target = activeWatch;
                      setActiveWatch(null);
                      onEnquireWatch(target);
                    }}
                    className="flex-1 rounded-full border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white text-xs font-semibold tracking-[0.14em] uppercase py-3.5 transition-colors cursor-pointer"
                  >
                    Boutique Viewing
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
