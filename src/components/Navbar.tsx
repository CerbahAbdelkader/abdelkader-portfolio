import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import { BrandLogo } from './BrandLogo';
import { MagneticButton } from './MagneticButton';

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#080B12]/82 backdrop-blur-xl border-b border-white/[0.07] py-3.5'
            : 'bg-transparent py-5 md:py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            id="nav-brand-logo"
            onClick={() => handleNavClick('home')}
            className="group focus-visible:outline-offset-4"
            aria-label={`${PROFILE.fullName} — Back to top`}
          >
            <BrandLogo />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.07] bg-[#101521]/65 px-2 py-1.5 backdrop-blur-md"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  href={`#${link.id}`}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 whitespace-nowrap ${
                    isActive ? 'text-[#F5F7FA]' : 'text-[#9BA8BA] hover:text-[#F5F7FA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.08] border border-white/[0.08]"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <MagneticButton
                id="nav-cta-lets-talk"
                href="#contact"
                onClick={() => handleNavClick('contact')}
                strength={0.22}
                className="group inline-flex items-center gap-2 rounded-full bg-[#267BFF] px-5 py-2.5 text-[13px] font-medium text-[#F5F7FA] transition-all duration-200 hover:bg-[#3A89FF] shadow-[0_6px_22px_rgba(38,123,255,0.28)] whitespace-nowrap"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            <button
              id="nav-mobile-toggle"
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-[#101521]/80 text-[#F5F7FA] lg:hidden transition-colors hover:border-[#4DA3FF]/40"
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#080B12]/95 backdrop-blur-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="flex h-full flex-col justify-between px-6 pt-28 pb-10">
              <nav className="flex flex-col" aria-label="Mobile navigation links">
                {NAV_LINKS.map((link, index) => {
                  const isActive = activeId === link.id;
                  return (
                    <motion.a
                      key={link.id}
                      id={`mobile-nav-link-${link.id}`}
                      href={`#${link.id}`}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * index, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      onClick={() => handleNavClick(link.id)}
                      className={`group flex items-baseline justify-between border-b border-white/[0.08] py-4 text-3xl font-sans font-medium tracking-[-0.03em] transition-colors ${
                        isActive ? 'text-[#4DA3FF]' : 'text-[#F5F7FA]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs font-sans tracking-[0.14em] text-[#6E7D93]">
                        0{index + 1}
                      </span>
                    </motion.a>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.26, duration: 0.3 }}
                className="space-y-5"
              >
                <a
                  id="mobile-cta-lets-talk"
                  href="#contact"
                  onClick={() => handleNavClick('contact')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#267BFF] px-6 py-3.5 text-sm font-medium text-[#F5F7FA]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <div className="flex items-center justify-between text-xs text-[#9BA8BA]">
                  <span>{PROFILE.contact.email}</span>
                  <span>{PROFILE.location}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
