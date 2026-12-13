"use client";

import { useState } from "react";
import { Watch } from "@/data/watches";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import CatalogSection from "./CatalogSection";
import CaliberCraftsmanship from "./CaliberCraftsmanship";
import WatchAssemblySection from "./WatchAssemblySection";
import AtelierSection from "./AtelierSection";
import Footer from "./Footer";
import EnquiryDrawer, { BagItem } from "./EnquiryDrawer";

export default function VajraExperience() {
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleAddToBag = (watch: Watch) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.watch.id === watch.id);
      if (existing) {
        return prev.map((item) =>
          item.watch.id === watch.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { watch, quantity: 1 }];
    });
  };

  const handleEnquireWatch = (watch: Watch) => {
    handleAddToBag(watch);
    setDrawerOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.watch.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (id: string) => {
    setBagItems((prev) => prev.filter((item) => item.watch.id !== id));
  };

  const scrollToAtelier = () => {
    const el = document.getElementById("atelier");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const totalCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0b] text-[#f5f3ef]">
      <Navbar
        cartCount={totalCount}
        onOpenCart={() => setDrawerOpen(true)}
        onOpenConcierge={scrollToAtelier}
      />

      <main className="flex-1">
        <HeroSection onOpenConcierge={scrollToAtelier} />
        <CatalogSection
          onAddToBag={handleAddToBag}
          onEnquireWatch={handleEnquireWatch}
        />
        <CaliberCraftsmanship />
        <WatchAssemblySection />
        <AtelierSection />
      </main>

      <Footer />

      <EnquiryDrawer
        open={drawerOpen}
        items={bagItems}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
