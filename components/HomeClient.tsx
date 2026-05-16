"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import GlossHero from "@/components/GlossHero";
import CategoryFilter from "@/components/CategoryFilter";
import PromoBanner from "@/components/PromoBanner";
import ProductShowcase from "@/components/ProductShowcase";
import LabialShowcase from "@/components/LabialShowcase";
import CapilarShowcase from "@/components/CapilarShowcase";
import CorporalShowcase from "@/components/CorporalShowcase";
import Footer from "@/components/Footer";

export default function HomeClient({ db }: { db: any }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const sections = db.sections || [];
  const models = db.models || [];
  const banners = db.banners || [];

  return (
    <main className="min-h-screen bg-[#07070b] overflow-x-hidden selection:bg-pink-500 selection:text-white">
      <Navbar />
      
      {/* Hero Section */}
      <div id="all">
        <GlossHero />
      </div>

      {/* Filter Menu */}
      <CategoryFilter 
        activeFilter={activeFilter} 
        setActiveFilter={setActiveFilter} 
      />

      {/* Dynamic Sections */}
      {sections.map((section: any) => {
        const isLabial = section.id === "gloss" || section.title.toLowerCase().includes("labial") || section.title.toLowerCase().includes("gloss");
        const isCapilar = section.id === "future" || section.title.toLowerCase().includes("capilar");
        const isCorporal = section.id === "corporal" || section.title.toLowerCase().includes("corporal");
        const items = db[section.id] || [];

        return (
          <React.Fragment key={section.id}>
            {/* Banner for this section if exists */}
            <PromoBanner banners={banners} location={section.id} />

            {/* Showcase */}
            {isLabial ? (
              <LabialShowcase 
                subtitle={section.subtitle}
                items={items}
                models={models}
              />
            ) : isCapilar ? (
              <CapilarShowcase 
                subtitle={section.subtitle}
                items={items}
              />
            ) : isCorporal ? (
              <CorporalShowcase 
                subtitle={section.subtitle}
                items={items}
              />
            ) : (
              <ProductShowcase 
                id={section.id}
                title={section.title}
                subtitle={section.subtitle}
                items={items}
                models={models}
              />
            )}
          </React.Fragment>
        );
      })}

      <Footer />
    </main>
  );
}
