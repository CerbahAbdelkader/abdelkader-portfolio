import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { InstagramIcon, LinkedinIcon } from './SocialIcons';

const headlineLines = ['Turning Digital', 'Strategies Into', 'Measurable Growth.'];

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '12%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 1.05]);
  const orbY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '20%']);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="surface-grain relative min-h-[100svh] overflow-x-clip bg-[#080B12] pt-28 pb-16 md:pt-36 md:pb-24 flex flex-col justify-between"
    >
      {/* Subtle atmospheric electric-blue ambient lighting — restrained and calm */}
      <motion.div
        style={{ y: orbY }}
        aria-hidden="true"
        className="ambient-blue-orb pointer-events-none absolute -top-24 right-[-8%] h-[520px] w-[520px] md:h-[680px] md:w-[680px] rounded-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[360px] w-[360px] rounded-full bg-[#267BFF]/[0.05] blur-[90px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 my-auto">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7 xl:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-medium tracking-[0.16em] text-[#9BA8BA] uppercase"
            >
              <span className="text-[#4DA3FF]">CERBAH Abdelkader</span>
              <span className="text-white/20" aria-hidden="true">
                /
              </span>
              <span>Media Buyer &amp; Commercial Development</span>
            </motion.p>

            {/* Progressive-reveal H1 — clean editorial typography, no gradient fills */}
            <h1 className="font-sans text-[clamp(2.45rem,4.9vw,4.55rem)] font-semibold leading-[1.04] tracking-[-0.036em] text-[#F5F7FA]">
              {headlineLines.map((line, idx) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className="block"
                    initial={{ y: '108%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.08 + idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {line === 'Measurable Growth.' ? (
                      <span className="sm:whitespace-nowrap">
                        Measurable <span className="text-[#4DA3FF]">Growth.</span>
                      </span>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-[540px] text-[16px] sm:text-[18px] leading-[1.68] text-[#9BA8BA] font-normal"
            >
              {PROFILE.heroSubheadline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                id="hero-cta-explore"
                href="#projects"
                strength={0.2}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#267BFF] px-7 py-3.5 text-[14px] font-medium text-[#F5F7FA] transition-all duration-200 hover:bg-[#3A89FF] shadow-[0_10px_30px_rgba(38,123,255,0.28)]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                id="hero-cta-contact"
                href="#contact"
                strength={0.18}
                className="group inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-7 py-3.5 text-[14px] font-medium text-[#F5F7FA] transition-all duration-200 hover:border-[#4DA3FF]/45 hover:bg-white/[0.06]"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight className="h-4 w-4 text-[#9BA8BA] transition-all duration-200 group-hover:text-[#4DA3FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </motion.div>

            {/* Social Links & Configurable Availability Line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.72 }}
              className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-white/[0.08] pt-6"
            >
              <div className="flex items-center gap-2.5">
                <a
                  id="hero-social-email"
                  href={`mailto:${PROFILE.contact.email}`}
                  aria-label="Send email to CERBAH Abdelkader"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.09] bg-[#101521]/80 text-[#9BA8BA] transition-colors hover:border-[#4DA3FF]/45 hover:text-[#F5F7FA]"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  id="hero-social-instagram"
                  href={PROFILE.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit CERBAH Abdelkader on Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.09] bg-[#101521]/80 text-[#9BA8BA] transition-colors hover:border-[#4DA3FF]/45 hover:text-[#F5F7FA]"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                {PROFILE.contact.linkedinUrl ? (
                  <a
                    id="hero-social-linkedin"
                    href={PROFILE.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit CERBAH Abdelkader on LinkedIn"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.09] bg-[#101521]/80 text-[#9BA8BA] transition-colors hover:border-[#4DA3FF]/45 hover:text-[#F5F7FA]"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                ) : (
                  <a
                    id="hero-social-linkedin"
                    href="#contact"
                    aria-label="LinkedIn profile link coming soon — view contact details"
                    title="LinkedIn URL configurable in src/data/portfolio.ts"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.07] bg-[#101521]/50 text-[#6E7D93] transition-colors hover:border-white/[0.18] hover:text-[#9BA8BA]"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                )}
              </div>

              {PROFILE.availability.enabled && (
                <p className="inline-flex items-center gap-2.5 text-[13px] text-[#9BA8BA]">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#4DA3FF]"
                    aria-hidden="true"
                  />
                  <span>{PROFILE.availability.text}</span>
                </p>
              )}
            </motion.div>
          </div>

          {/* Sculptural Visual Composition — zero fake analytics or invented metrics */}
          <div className="lg:col-span-5 xl:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto max-w-[430px] lg:ml-auto lg:mr-0"
            >
              {/* Soft outer light halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[28px] bg-gradient-to-tr from-[#267BFF]/14 via-transparent to-[#4DA3FF]/8 blur-2xl"
              />

              <div className="relative overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#101521] shadow-[0_32px_80px_rgba(0,0,0,0.55)]">
                <motion.div
                  style={{ y: imageY, scale: imageScale }}
                  className="aspect-[3/4] w-full overflow-hidden"
                >
                  <img
                    src={PROFILE.heroImage}
                    alt={PROFILE.heroImageAlt}
                    className="h-full w-full object-cover"
                    loading="eager"
                    fetchPriority="high"
                  />
                </motion.div>

                {/* Minimal editorial caption plate — strictly discipline positioning, zero fake metrics */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080B12]/92 via-[#080B12]/55 to-transparent p-6 pt-16">
                  <div className="flex items-end justify-between gap-4 border-t border-white/[0.12] pt-4">
                    <div>
                      <p className="text-[11px] font-medium tracking-[0.14em] text-[#4DA3FF] uppercase">
                        Focus Areas
                      </p>
                      <p className="mt-1 text-[14px] font-medium text-[#F5F7FA]">
                        Meta &amp; TikTok Ads · Lead Gen · Sales
                      </p>
                    </div>
                    <span className="shrink-0 text-[11px] font-medium tracking-[0.12em] text-[#9BA8BA] uppercase">
                      {PROFILE.location}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom discipline strip — restrained editorial anchor */}
      <div className="relative z-10 mx-auto mt-14 w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/[0.08] pt-5 text-[12px] tracking-[0.1em] text-[#6E7D93] uppercase"
        >
          <p className="text-[#9BA8BA]">
            Performance Marketing &nbsp;·&nbsp; Media Buying &nbsp;·&nbsp; Commercial Development
          </p>
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-[#9BA8BA] transition-colors hover:text-[#4DA3FF]"
          >
            <span>Scroll to explore</span>
            <ArrowDownRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
