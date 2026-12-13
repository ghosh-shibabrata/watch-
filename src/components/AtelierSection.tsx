"use client";

import { useState } from "react";
import { CheckCircle2, MapPin } from "lucide-react";
import Reveal from "./Reveal";

const SALONS = [
  {
    city: "Mumbai Flagship",
    address: "14 Rope Walk Lane, Kala Ghoda, Fort, Mumbai 400001",
    hours: "Tue – Sun · 11:00 AM – 8:00 PM",
  },
  {
    city: "New Delhi Salon",
    address: "Middle Lane, Khan Market, New Delhi 110003",
    hours: "Tue – Sun · 11:30 AM – 8:00 PM",
  },
  {
    city: "Bengaluru Lounge",
    address: "Lavelle Road, Shanthala Nagar, Bengaluru 560001",
    hours: "Wed – Sun · 11:00 AM – 7:30 PM",
  },
];

export default function AtelierSection() {
  const [salon, setSalon] = useState("Mumbai — Kala Ghoda");
  const [date, setDate] = useState("");
  const [email, setEmail] = useState("");
  const [booked, setBooked] = useState(false);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <section id="atelier" className="bg-[#f4f2ed] text-[#1a1a1a] py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <Reveal className="lg:col-span-6">
          <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#006039]">
            Official Vajra Boutiques
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#111111] mt-3 leading-tight">
            Find Your Nearest Salon
          </h2>
          <p className="mt-4 text-base text-[#4f4f4f] font-light max-w-lg leading-relaxed">
            Nothing replaces experiencing the weight of Grade-5 titanium and
            18k gold on the wrist. Meet our master horological advisors in
            person across India.
          </p>

          <div className="mt-10 divide-y divide-[#dcd9d0] border-y border-[#dcd9d0]">
            {SALONS.map((item) => (
              <div key={item.city} className="py-5 flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#006039] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-lg font-semibold text-[#111111]">
                    {item.city}
                  </h3>
                  <p className="text-sm text-[#555555] mt-1">{item.address}</p>
                  <p className="text-xs text-[#006039] font-medium mt-1.5">
                    {item.hours}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delayMs={120} className="lg:col-span-5 lg:col-start-8">
          <div className="bg-white border border-[#e3e0d8] p-7 sm:p-10 shadow-sm">
            {booked ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="w-11 h-11 text-[#006039] mx-auto mb-4" />
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#006039]">
                  Appointment Confirmed
                </p>
                <h3 className="text-2xl font-semibold text-[#111111] mt-2">
                  We look forward to welcoming you.
                </h3>
                <p className="text-sm text-[#555555] mt-3 leading-relaxed">
                  Your private viewing request for{" "}
                  <span className="text-[#111111] font-medium">{salon}</span> has
                  been confirmed for{" "}
                  <span className="text-[#111111] font-medium">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setBooked(false)}
                  className="mt-6 text-xs font-semibold tracking-[0.14em] uppercase text-[#006039] underline cursor-pointer"
                >
                  Schedule Another Visit
                </button>
              </div>
            ) : (
              <>
                <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#006039]">
                  Private Consultation
                </p>
                <h3 className="text-2xl font-semibold text-[#111111] mt-1">
                  Book an Appointment
                </h3>
                <p className="text-xs text-[#666666] mt-2">
                  Reserve a one-on-one session with our watchmakers.
                </p>

                <form onSubmit={handleBook} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#555555] mb-1.5">
                      Boutique Location
                    </label>
                    <select
                      value={salon}
                      onChange={(e) => setSalon(e.target.value)}
                      className="w-full bg-[#faf9f6] border border-[#d6d3cb] px-3.5 py-3 text-sm text-[#111111] focus:outline-none focus:border-[#006039]"
                    >
                      <option>Mumbai — Kala Ghoda</option>
                      <option>New Delhi — Khan Market</option>
                      <option>Bengaluru — Lavelle Road</option>
                      <option>Insured Video Presentation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#555555] mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-[#faf9f6] border border-[#d6d3cb] px-3.5 py-3 text-sm text-[#111111] focus:outline-none focus:border-[#006039]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#555555] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="collector@domain.in"
                      className="w-full bg-[#faf9f6] border border-[#d6d3cb] px-3.5 py-3 text-sm text-[#111111] placeholder:text-[#999999] focus:outline-none focus:border-[#006039]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#006039] hover:bg-[#004b2c] text-white text-xs font-semibold tracking-[0.16em] uppercase py-4 transition-colors cursor-pointer"
                  >
                    Confirm Appointment
                  </button>
                </form>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
