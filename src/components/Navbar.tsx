"use client";

import { useEffect, useState } from "react";
import { MapPin, Menu, ShoppingBag, X } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenConcierge: () => void;
}

const NAV_ITEMS = [
  { label: "Watches", href: "#collection" },
  { label: "Watchmaking", href: "#caliber" },
  { label: "Anatomy", href: "#assembly" },
  { label: "Boutiques", href: "#atelier" },
];

export default function Navbar({ cartCount, onOpenCart, onOpenConcierge }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#006039] text-white shadow-lg py-3.5"
            : "bg-gradient-to-b from-black/75 via-black/35 to-transparent text-white py-5"
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-3 items-center"
          aria-label="Primary Navigation"
        >
          {/* Left Links (Desktop) / Menu Button (Mobile) */}
          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-white/90 hover:text-[#e2c78c] cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
              <span className="hidden sm:inline">Menu</span>
            </button>

            <div className="hidden lg:flex items-center gap-7">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-xs font-medium tracking-[0.06em] text-white/90 hover:text-[#e2c78c] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Centered Iconic Crown & Wordmark */}
          <div className="flex justify-center">
            <a href="#hero" className="flex flex-col items-center leading-none group">
              <svg
                viewBox="0 0 36 22"
                className="w-6 h-4 mb-1 text-[#c9a96e] transition-transform duration-300 group-hover:scale-105"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M18 1.5l3.2 8.2L29 4l-2.5 11.5h-17L7 4l7.8 5.7L18 1.5zM8.5 17.5h19v2h-19v-2z" />
              </svg>
              <span className="text-lg sm:text-xl font-semibold tracking-[0.3em] text-white">
                VAJRA
              </span>
            </a>
          </div>

          {/* Right Utilities */}
          <div className="flex items-center justify-end gap-4 sm:gap-6">
            <button
              type="button"
              onClick={onOpenConcierge}
              className="hidden md:inline-flex items-center gap-1.5 text-xs tracking-[0.06em] text-white/90 hover:text-[#e2c78c] transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#c9a96e]" />
              <span>Store Locator</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 text-xs tracking-[0.06em] text-white/95 hover:text-[#e2c78c] transition-colors cursor-pointer"
              aria-label={`Open allocation bag (${cartCount} items)`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Selection</span>
              {cartCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-[#c9a96e] text-[#0a0a0b] text-[10px] font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[100] bg-[#006039] text-white flex flex-col justify-between p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Menu"
        >
          <div className="flex items-center justify-between">
            <span className="text-xl font-semibold tracking-[0.28em]">VAJRA</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="p-2 text-white/80 hover:text-white cursor-pointer"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col items-center gap-7 my-auto">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-medium tracking-[0.08em] text-white hover:text-[#e2c78c] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenConcierge();
            }}
            className="w-full rounded-full bg-white text-[#006039] text-xs font-semibold tracking-[0.14em] uppercase py-4 cursor-pointer"
          >
            Book a Private Appointment
          </button>
        </div>
      )}
    </>
  );
}
