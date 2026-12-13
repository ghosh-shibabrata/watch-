"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CheckCircle2, Minus, Plus, ShieldCheck, Trash2, X } from "lucide-react";
import { Watch, formatInr } from "@/data/watches";

export interface BagItem {
  watch: Watch;
  quantity: number;
}

interface EnquiryDrawerProps {
  open: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClearBag: () => void;
}

export default function EnquiryDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearBag,
}: EnquiryDrawerProps) {
  const [clientName, setClientName] = useState("");
  const [phone, setPhone] = useState("");
  const [citySalon, setCitySalon] = useState("Insured Pan-India Delivery");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.watch.priceInr * item.quantity,
    0
  );

  const handleSubmitAllocation = (e: React.FormEvent) => {
    e.preventDefault();
    const refCode = `VJ-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
    onClearBag();
  };

  return (
    <div
      className="fixed inset-0 z-[120] bg-black/65 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your Vajra Selection"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-white text-[#1a1a1a] flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#e5e3dc] flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#006039]">
              Boutique Selection
            </p>
            <h3 className="text-xl font-semibold text-[#111111] mt-0.5">
              Your Allocation
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              onClose();
            }}
            className="p-2 text-[#666666] hover:text-[#111111] cursor-pointer"
            aria-label="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {submittedRef ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <CheckCircle2 className="w-12 h-12 text-[#006039] mb-4" />
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#006039]">
                Allocation Request Logged
              </p>
              <h4 className="text-2xl font-semibold text-[#111111] mt-2">
                Thank you, {clientName || "Collector"}.
              </h4>
              <p className="text-sm text-[#555555] mt-3 max-w-xs leading-relaxed">
                Reference <span className="font-semibold text-[#111111]">{submittedRef}</span>{" "}
                has been assigned to our boutique advisor for{" "}
                <span className="text-[#111111] font-medium">{citySalon}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  onClose();
                }}
                className="mt-8 rounded-full bg-[#006039] text-white text-xs font-semibold tracking-[0.16em] uppercase px-7 py-3.5 cursor-pointer"
              >
                Return to Store
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="text-xl font-medium text-[#111111]">
                Your selection is empty.
              </p>
              <p className="text-xs text-[#666666] mt-2 max-w-xs">
                Select any Vajra timepiece from our collection to request an
                allocation or schedule a boutique presentation.
              </p>
              <a
                href="#collection"
                onClick={onClose}
                className="mt-6 rounded-full border border-[#006039] text-[#006039] text-xs font-semibold tracking-[0.14em] uppercase px-6 py-2.5 hover:bg-[#006039] hover:text-white transition-colors"
              >
                Explore Timepieces
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ watch, quantity }) => (
                <div
                  key={watch.id}
                  className="flex gap-4 p-3.5 border border-[#e5e3dc] bg-[#faf9f6]"
                >
                  <div className="relative w-20 h-20 overflow-hidden shrink-0 bg-[#0e0f12]">
                    <Image
                      src={watch.image}
                      alt={watch.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#006039]">
                          Ref. {watch.reference}
                        </p>
                        <h4 className="text-base font-semibold text-[#111111] truncate">
                          {watch.name}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(watch.id)}
                        className="text-[#888888] hover:text-rose-600 cursor-pointer"
                        aria-label={`Remove ${watch.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#d6d3cb] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(watch.id, -1)}
                          className="p-1.5 text-[#555555] hover:text-[#111111] cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-medium">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(watch.id, 1)}
                          className="p-1.5 text-[#555555] hover:text-[#111111] cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#111111]">
                        {formatInr(watch.priceInr * quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              <form
                id="allocationForm"
                onSubmit={handleSubmitAllocation}
                className="pt-4 mt-4 border-t border-[#e5e3dc] space-y-3"
              >
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#006039]">
                  Client Information
                </p>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full bg-[#faf9f6] border border-[#d6d3cb] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#888888] focus:outline-none focus:border-[#006039]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp (+91)"
                  className="w-full bg-[#faf9f6] border border-[#d6d3cb] px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#888888] focus:outline-none focus:border-[#006039]"
                />
                <select
                  value={citySalon}
                  onChange={(e) => setCitySalon(e.target.value)}
                  aria-label="Delivery or Salon Preference"
                  className="w-full bg-[#faf9f6] border border-[#d6d3cb] px-3.5 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#006039]"
                >
                  <option>Insured Pan-India Delivery</option>
                  <option>Mumbai Salon — Kala Ghoda</option>
                  <option>New Delhi Salon — Khan Market</option>
                  <option>Bengaluru Salon — Lavelle Road</option>
                </select>
              </form>
            </div>
          )}
        </div>

        {items.length > 0 && !submittedRef && (
          <div className="p-6 border-t border-[#e5e3dc] bg-[#faf9f6]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs tracking-[0.12em] uppercase text-[#555555]">
                Estimated Total (Incl. GST)
              </span>
              <span className="text-xl font-semibold text-[#111111]">
                {formatInr(subtotal)}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#555555] mb-4">
              <ShieldCheck className="w-4 h-4 text-[#006039]" />
              <span>Complimentary insured &amp; armoured pan-India transit</span>
            </div>
            <button
              type="submit"
              form="allocationForm"
              className="w-full rounded-full bg-[#006039] hover:bg-[#004b2c] text-white text-xs font-semibold tracking-[0.16em] uppercase py-4 transition-colors cursor-pointer"
            >
              Request Boutique Allocation
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
