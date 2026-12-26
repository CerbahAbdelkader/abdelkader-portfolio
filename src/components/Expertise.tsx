import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { EXPERTISE_ITEMS } from '../data/portfolio';

const primaryItems = EXPERTISE_ITEMS.filter((item) => item.tier === 'primary');
const supportingItem = EXPERTISE_ITEMS.find((item) => item.tier === 'supporting');
const secondaryItem = EXPERTISE_ITEMS.find((item) => item.tier === 'secondary');

const cardReveal = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export const Expertise: React.FC = () => {
  return (
    <section
      id="expertise"
      className="surface-grain relative bg-[#080B12] py-24 md:py-32 hairline-t"
      aria-labelledby="expertise-heading"
    >
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          variants={cardReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-[680px]">
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#4DA3FF] uppercase">
              Expertise
            </p>
            <h2
              id="expertise-heading"
              className="mt-4 font-sans text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#F5F7FA]"
            >
              Capabilities Built Around Acquisition &amp; Revenue.
            </h2>
          </div>
          <p className="max-w-[360px] text-[15px] leading-[1.65] text-[#9BA8BA]">
            Performance marketing and commercial execution sit at the core. Creative production and web delivery reinforce every campaign.
          </p>
        </motion.div>

        {/* Primary Pillars: 01 & 02 — visually dominant */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {primaryItems.map((item, idx) => (
            <motion.article
              key={item.number}
              variants={cardReveal}
              custom={idx * 0.1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              className="editorial-card group relative flex flex-col justify-between overflow-hidden rounded-[22px] p-8 sm:p-10"
            >
              {/* Subtle top sheen on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#267BFF]/[0.07] blur-[60px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
                  <span className="font-sans text-[42px] sm:text-[52px] font-light leading-none tracking-[-0.04em] text-[#4DA3FF]/90">
                    {item.number}
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.16em] text-[#9BA8BA] uppercase">
                    Core Discipline
                  </span>
                </div>

                <h3 className="mt-7 font-sans text-[26px] sm:text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#F5F7FA]">
                  {item.title}
                </h3>

                <p className="mt-4 max-w-[500px] text-[15.5px] leading-[1.68] text-[#9BA8BA]">
                  {item.summary}
                </p>

                <ul className="mt-8 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {item.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#D7E0EC]"
                    >
                      <span
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#267BFF]"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 mt-9 flex items-center justify-end border-t border-white/[0.07] pt-5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#9BA8BA] transition-colors hover:text-[#4DA3FF]"
                >
                  <span>Explore related work</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Supporting Pillar: 03 Creative Production & Social Media — wide editorial strip */}
        {supportingItem && (
          <motion.article
            variants={cardReveal}
            custom={0.14}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="mt-6 rounded-[20px] border border-white/[0.08] bg-[#101521]/85 p-7 sm:p-9 transition-colors duration-300 hover:border-white/[0.15]"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-4">
                  <span className="font-sans text-[28px] font-light tracking-[-0.03em] text-[#4DA3FF]">
                    {supportingItem.number}
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.16em] text-[#6E7D93] uppercase">
                    Supporting Discipline
                  </span>
                </div>
                <h3 className="mt-4 font-sans text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] text-[#F5F7FA]">
                  {supportingItem.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.68] text-[#9BA8BA]">
                  {supportingItem.summary}
                </p>
              </div>

              <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-white/[0.08]">
                <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {supportingItem.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-center gap-2.5 border-b border-white/[0.06] pb-3 text-[14px] text-[#C8D3E1]"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-[#4DA3FF]" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        )}

        {/* Secondary Pillar: 04 Web Development — intentionally lighter & compact */}
        {secondaryItem && (
          <motion.article
            variants={cardReveal}
            custom={0.2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="mt-8 flex flex-col gap-5 border-t border-white/[0.08] pt-8 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="max-w-[560px]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-[13px] font-medium text-[#6E7D93]">
                  {secondaryItem.number}
                </span>
                <h3 className="font-sans text-[19px] font-medium text-[#F5F7FA]">
                  {secondaryItem.title}
                </h3>
                <span className="rounded-full border border-white/[0.1] px-2.5 py-0.5 text-[10.5px] font-medium tracking-[0.12em] text-[#9BA8BA] uppercase">
                  Complementary
                </span>
              </div>
              <p className="mt-2.5 text-[14px] leading-[1.65] text-[#9BA8BA]">
                {secondaryItem.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-[480px] lg:justify-end">
              {secondaryItem.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="rounded-full border border-white/[0.08] bg-[#101521] px-3.5 py-1.5 text-[12.5px] text-[#9BA8BA]"
                >
                  {cap}
                </span>
              ))}
            </div>
          </motion.article>
        )}
      </div>
    </section>
  );
};
