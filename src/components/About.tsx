import React from 'react';
import { motion } from 'framer-motion';
import { ABOUT_CONTENT } from '../data/portfolio';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative bg-[#101521] py-24 md:py-32 hairline-t"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Split */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left sticky editorial headline */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="lg:col-span-5"
          >
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#4DA3FF] uppercase">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2
              id="about-heading"
              className="mt-4 font-sans text-[clamp(2.2rem,4.4vw,3.65rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#F5F7FA]"
            >
              {ABOUT_CONTENT.title}
            </h2>
            <div className="mt-8 hidden lg:block max-w-[300px] border-l-2 border-[#267BFF]/60 pl-5">
              <p className="text-[14px] leading-[1.65] text-[#9BA8BA]">
                Connecting advertising visibility with real prospect conversations and commercial outcomes.
              </p>
            </div>
          </motion.div>

          {/* Right editorial narrative + hairline-divided highlights */}
          <div className="lg:col-span-7">
            <div className="space-y-6">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  variants={fadeUp}
                  custom={idx * 0.08}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 'some' }}
                  className={
                    idx === 0
                      ? 'text-[19px] sm:text-[22px] leading-[1.52] font-normal text-[#F5F7FA] tracking-[-0.015em]'
                      : 'text-[16px] sm:text-[17px] leading-[1.72] text-[#9BA8BA]'
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Clean hairline index of practical strengths — avoids repetitive box cards */}
            <motion.div
              variants={fadeUp}
              custom={0.2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              className="mt-14 grid gap-x-10 sm:grid-cols-2 border-t border-white/[0.08]"
            >
              {ABOUT_CONTENT.highlights.map((item, idx) => (
                <div
                  key={item.label}
                  className="group border-b border-white/[0.08] py-5 transition-colors hover:border-[#4DA3FF]/35"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-[11px] font-medium tracking-[0.14em] text-[#4DA3FF]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-sans text-[15px] font-medium text-[#F5F7FA]">
                      {item.label}
                    </h3>
                  </div>
                  <p className="mt-2 pl-7 text-[14px] leading-[1.6] text-[#9BA8BA]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Complementary skill note — keeps marketing primary */}
            <motion.div
              variants={fadeUp}
              custom={0.28}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6"
            >
              <span className="shrink-0 text-[11px] font-medium tracking-[0.15em] text-[#6E7D93] uppercase">
                Complementary toolkit
              </span>
              <p className="text-[13.5px] leading-[1.65] text-[#9BA8BA]">
                {ABOUT_CONTENT.complementary.join(' · ')}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
