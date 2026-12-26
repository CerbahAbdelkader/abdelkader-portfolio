import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolio';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative bg-[#101521] py-24 md:py-32 hairline-t"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left sticky header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
          >
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#4DA3FF] uppercase">
              Experience
            </p>
            <h2
              id="experience-heading"
              className="mt-4 font-sans text-[clamp(2.1rem,4vw,3.3rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F5F7FA]"
            >
              Practical Work Across Agencies &amp; Brands.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.68] text-[#9BA8BA]">
              Hands-on experience combining campaign execution, client communication, and commercial follow-through across diverse sectors.
            </p>
          </motion.div>

          {/* Right Vertical Timeline */}
          <div className="relative lg:col-span-8">
            {/* Subtle vertical guide rail */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[11px] w-px bg-gradient-to-b from-[#267BFF]/60 via-white/[0.12] to-transparent md:left-[15px]"
            />

            <div className="space-y-12">
              {EXPERIENCE_ITEMS.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="relative pl-10 md:pl-14"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[5px] top-[7px] flex h-[13px] w-[13px] items-center justify-center rounded-full md:left-[9px] ${
                      item.isCurrent
                        ? 'bg-[#267BFF] ring-4 ring-[#267BFF]/20'
                        : 'border border-white/30 bg-[#101521]'
                    }`}
                  />

                  <div className="border-b border-white/[0.08] pb-12 last:border-b-0">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.16em] text-[#4DA3FF] uppercase">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{item.company}</span>
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-medium tracking-[0.06em] ${
                          item.isCurrent
                            ? 'bg-[#267BFF]/15 text-[#4DA3FF] border border-[#267BFF]/30'
                            : 'bg-white/[0.04] text-[#9BA8BA] border border-white/[0.08]'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <h3 className="mt-4 font-sans text-[24px] sm:text-[28px] font-semibold tracking-[-0.025em] text-[#F5F7FA]">
                      {item.role}
                    </h3>

                    <p className="mt-3 max-w-[650px] text-[15.5px] leading-[1.68] text-[#9BA8BA]">
                      {item.overview}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {item.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#D7E0EC]"
                        >
                          <span
                            className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#4DA3FF]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {item.industries && item.industries.length > 0 && (
                      <div className="mt-7">
                        <p className="text-[11px] font-medium tracking-[0.15em] text-[#6E7D93] uppercase">
                          Industries Covered
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {item.industries.map((industry) => (
                            <span
                              key={industry}
                              className="rounded-full border border-white/[0.09] bg-[#080B12]/70 px-3.5 py-1.5 text-[12.5px] text-[#C8D3E1]"
                            >
                              {industry}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {item.collaborationNote && (
                      <p className="mt-6 flex items-center gap-2 text-[13px] text-[#9BA8BA]">
                        <Users className="h-3.5 w-3.5 text-[#4DA3FF]" aria-hidden="true" />
                        <span>{item.collaborationNote}</span>
                      </p>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
