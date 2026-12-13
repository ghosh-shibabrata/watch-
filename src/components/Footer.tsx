export default function Footer() {
  return (
    <footer className="bg-[#121316] text-white">
      {/* Signature Emerald Guarantee Ribbon */}
      <div className="bg-[#006039] py-7 px-5 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-lg sm:text-xl font-medium tracking-tight text-white">
            Vajra Official Guarantee · Five-Year International Mechanical Warranty
          </p>
          <a
            href="#atelier"
            className="rounded-full border border-white/60 hover:bg-white hover:text-[#006039] text-white text-[11px] font-semibold tracking-[0.16em] uppercase px-6 py-2.5 transition-colors"
          >
            Locate a Boutique
          </a>
        </div>
      </div>

      {/* Multi-Column Heritage Store Directory */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div>
          <p className="text-lg font-semibold tracking-[0.26em] text-white mb-4">
            VAJRA
          </p>
          <p className="text-xs text-white/60 leading-relaxed font-light">
            Independent mechanical watchmaking rooted in Indian astronomical
            heritage and superlative chronometry.
          </p>
        </div>

        <div>
          <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#c9a96e] mb-4">
            Vajra Watches
          </h4>
          <ul className="space-y-2.5 text-xs text-white/75">
            <li><a href="#collection" className="hover:text-white transition-colors">All Timepieces</a></li>
            <li><a href="#collection" className="hover:text-white transition-colors">Suryavanshi Openworked</a></li>
            <li><a href="#collection" className="hover:text-white transition-colors">Deccan Tri-Compax</a></li>
            <li><a href="#collection" className="hover:text-white transition-colors">Chandra Astronomical</a></li>
            <li><a href="#collection" className="hover:text-white transition-colors">Meridian Traveller GMT</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#c9a96e] mb-4">
            Watchmaking
          </h4>
          <ul className="space-y-2.5 text-xs text-white/75">
            <li><a href="#caliber" className="hover:text-white transition-colors">Caliber VJ-01</a></li>
            <li><a href="#assembly" className="hover:text-white transition-colors">Watch Anatomy</a></li>
            <li><a href="#caliber" className="hover:text-white transition-colors">Chronometric Testing</a></li>
            <li><a href="#caliber" className="hover:text-white transition-colors">Materials &amp; Alloys</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#c9a96e] mb-4">
            Official Boutiques
          </h4>
          <ul className="space-y-2.5 text-xs text-white/75">
            <li><a href="#atelier" className="hover:text-white transition-colors">Mumbai · Kala Ghoda</a></li>
            <li><a href="#atelier" className="hover:text-white transition-colors">New Delhi · Khan Market</a></li>
            <li><a href="#atelier" className="hover:text-white transition-colors">Bengaluru · Lavelle Road</a></li>
            <li><a href="#atelier" className="hover:text-white transition-colors">Book an Appointment</a></li>
          </ul>
        </div>
      </div>

      {/* Copyright + Bottom Signature Watermark */}
      <div className="border-t border-white/10 py-6 px-5 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/50">
          <p>© 2026 VAJRA HOROLOGIE PVT. LTD. ALL RIGHTS RESERVED.</p>
          <p>PRICES IN INR (₹) · MUMBAI &amp; GENEVA</p>
        </div>

        <div className="max-w-7xl mx-auto mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-center">
          <a
            href="https://tessimo.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] tracking-[0.16em] uppercase text-white/45 hover:text-[#e2c78c] transition-colors"
          >
            Developed by{" "}
            <span className="text-white/75 font-medium">Tessimo Technology</span>{" "}
            <span className="text-[#c9a96e]/80">(tessimo.in)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
