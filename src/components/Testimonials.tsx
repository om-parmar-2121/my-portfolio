"use client";

import React from "react";
import { testimonialsData } from "@/data/testimonials";
import { Star, Quote } from "lucide-react";

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 relative border-b border-surface-border bg-surface">
      <div className="site-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="ui-label mb-4">
              <span className="text-accent font-mono">04 //</span>
              <span className="tracking-widest uppercase">ENDORSEMENTS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground font-display uppercase">
              What Founders Say.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-foreground-muted max-w-md font-normal">
            Trusted by venture-backed founders, agency owners, and engineering leaders across the globe.
          </p>
        </div>

        {/* Testimonials 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="ui-card p-8 sm:p-10 hover:border-surface-border transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Rating & Project Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <span className="px-2.5 py-1 rounded bg-surface-subtle border border-surface-border text-[10px] font-mono text-foreground-muted uppercase tracking-wider">
                    {item.projectTag}
                  </span>
                </div>

                {/* Quote Text */}
                <p className="text-foreground-muted text-base sm:text-lg leading-relaxed mb-8 italic font-light">
                  &quot;{item.content}&quot;
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 border-t border-surface-border flex items-center gap-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-surface-border"
                  loading="lazy"
                />
                <div>
                  <h4 className="text-sm font-bold text-foreground font-display">
                    {item.name}
                  </h4>
                  <p className="text-xs text-foreground-muted font-mono">
                    {item.role} • <span className="text-accent">{item.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
