"use client";

import { Code2, Layers, Palette, Sparkles } from "lucide-react";
import SiteContainer from "./SiteContainer";
import { companyPillars } from "@/data/featuredClients";

const pillarIcons = [Code2, Layers, Palette];

export default function FeaturedClients() {
  return (
    <section
      id="featured-work"
      className="home-section section-surface border-y border-[var(--color-border)] overflow-hidden"
    >
      <SiteContainer>
        {/* What we do — quick context */}
        <div className="featured-clients-intro home-section-head text-center max-w-3xl mx-auto">
          <span className="section-label-light mb-4 inline-flex">
            <Sparkles size={14} className="text-[var(--color-accent)]" />
            What We Do
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-text)] leading-tight">
            Technology Solutions That Drive{" "}
            <span className="whitespace-nowrap text-[var(--color-primary)]">Business Growth</span>
          </h2>
          <p className="mt-4 text-base lg:text-lg text-[var(--color-text-muted)] leading-relaxed">
            From custom software development to intelligent automation, we build technology
            solutions that help businesses innovate, operate efficiently, and scale.
          </p>
        </div>

        <div className="featured-clients-pillars home-section-head grid sm:grid-cols-3 gap-4 lg:gap-5 max-w-4xl mx-auto">
          {companyPillars.map((pillar, i) => {
            const Icon = pillarIcons[i];
            return (
              <div
                key={pillar.title}
                className="home-pillar-card text-center sm:text-left p-4 lg:p-5 rounded-xl border border-[var(--color-border)] bg-white"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg icon-badge-blue mb-3">
                  <Icon size={18} />
                </span>
                <h3 className="font-display font-bold text-sm lg:text-base text-[var(--color-text)]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs lg:text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </SiteContainer>
    </section>
  );
}
