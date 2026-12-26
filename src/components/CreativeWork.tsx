import React from 'react';
import { motion } from 'framer-motion';
import { Expand, Play } from 'lucide-react';
import { CREATIVE_WORK_ITEMS, type CreativeWorkItem } from '../data/portfolio';

interface CreativeWorkProps {
  onSelectMedia: (item: CreativeWorkItem) => void;
}

export const CreativeWork: React.FC<CreativeWorkProps> = ({ onSelectMedia }) => {
  return (
    <section
      id="creative"
      className="surface-grain relative bg-[#080B12] py-24 md:py-32 hairline-t"
      aria-labelledby="creative-heading"
    >
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-[660px]">
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#4DA3FF] uppercase">
              Creative Work
            </p>
            <h2
              id="creative-heading"
              className="mt-4 font-sans text-[clamp(2.1rem,4.2vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F5F7FA]"
            >
              Ad Creatives, Video Editing &amp; Visual Concepts.
            </h2>
          </div>

          <p className="max-w-[390px] text-[14px] leading-[1.66] text-[#9BA8BA]">
            Preview gallery layout for promotional reels, CapCut edits, and social visuals. Current imagery uses clearly labeled sample stand-ins ready to be replaced with approved client assets.
          </p>
        </motion.div>

        {/* Responsive Asymmetric Editorial Masonry Grid */}
        <div className="mt-12 grid gap-5 md:grid-cols-12">
          {CREATIVE_WORK_ITEMS.map((item, idx) => {
            // Intentional asymmetric editorial rhythm:
            // Row 1: tall left (4) + tall center (4) + stacked right (4)
            // Wait — we have 5 items, so:
            // idx 0 (tall): col-span-4 row-span-2
            // idx 1 (tall): col-span-4 row-span-2
            // idx 2 (wide): col-span-4 row-span-1
            // idx 3 (wide): col-span-4 row-span-1
            // idx 4 (wide full width banner or 12 cols): clean panoramic showcase
            const layoutClass =
              idx === 0 || idx === 1
                ? 'md:col-span-6 lg:col-span-4 lg:row-span-2 aspect-[3/4] lg:aspect-auto lg:min-h-[500px]'
                : idx === 2 || idx === 3
                ? 'md:col-span-6 lg:col-span-4 aspect-[16/10] lg:aspect-auto lg:min-h-[240px]'
                : 'md:col-span-12 aspect-[16/9] md:aspect-[21/9]';

            return (
              <motion.button
                key={item.id}
                id={`creative-item-${item.id}`}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => onSelectMedia(item)}
                className={`group relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#101521] text-left transition-colors duration-300 hover:border-[#4DA3FF]/35 ${layoutClass}`}
                aria-label={`Preview ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />

                {/* Overlay scrim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080B12]/90 via-[#080B12]/25 to-[#080B12]/10 transition-opacity duration-300 group-hover:from-[#080B12]/95"
                />

                {/* Top bar */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/[0.14] bg-[#080B12]/72 px-3 py-1 text-[10.5px] font-medium tracking-[0.08em] text-[#C8D3E1] uppercase backdrop-blur-md">
                    {item.isPlaceholder ? 'Sample · Replaceable' : item.format}
                  </span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] bg-[#080B12]/72 text-[#F5F7FA] backdrop-blur-md transition-transform duration-300 group-hover:scale-105 group-hover:border-[#4DA3FF]/50 group-hover:text-[#4DA3FF]">
                    {item.mediaType === 'video' ? (
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    ) : (
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>
                </div>

                {/* Bottom metadata */}
                <div className="absolute inset-x-5 bottom-5">
                  <p className="text-[11px] font-medium tracking-[0.12em] text-[#4DA3FF] uppercase">
                    {item.format} · {item.toolHint}
                  </p>
                  <h3 className="mt-1.5 font-sans text-[17px] sm:text-[19px] font-medium leading-[1.25] text-[#F5F7FA]">
                    {item.title}
                  </h3>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
