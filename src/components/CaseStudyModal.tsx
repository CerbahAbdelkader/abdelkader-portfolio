import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, FileText, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#04060A]/82 p-4 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            key="case-study-panel"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-[920px] overflow-y-auto rounded-[24px] border border-white/[0.1] bg-[#0F1521] shadow-[0_32px_100px_rgba(0,0,0,0.75)]"
          >
            {/* Close Button */}
            <button
              id="case-study-close"
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="sticky top-4 right-4 z-20 ml-auto mr-4 mt-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-[#080B12]/85 text-[#F5F7FA] backdrop-blur-md transition-colors hover:border-[#4DA3FF]/50 hover:text-[#4DA3FF]"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div className="-mt-10 px-6 pb-8 sm:px-10 sm:pb-10">
              {/* Eyebrow & Status */}
              <div className="flex flex-wrap items-center gap-3 pr-12">
                <span className="text-[11.5px] font-medium tracking-[0.14em] text-[#4DA3FF] uppercase">
                  {project.category}
                </span>
                <span className="text-white/20" aria-hidden="true">
                  /
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] text-[#9BA8BA]">
                  {project.isTemplate && <FileText className="h-3.5 w-3.5" aria-hidden="true" />}
                  {project.statusLabel}
                </span>
              </div>

              <h3
                id="case-study-title"
                className="mt-3 pr-10 font-sans text-[28px] sm:text-[38px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#F5F7FA]"
              >
                {project.title}
              </h3>

              <p className="mt-2 text-[15px] text-[#9BA8BA]">{project.subtitle}</p>

              {/* Hero Image */}
              <div className="mt-7 overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#080B12]">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="aspect-[16/9] w-full object-cover"
                />
                {project.caseStudy.gallery[0] && (
                  <p className="border-t border-white/[0.07] px-4 py-2.5 text-[12px] text-[#9BA8BA]">
                    {project.caseStudy.gallery[0].caption}
                  </p>
                )}
              </div>

              {/* Meta Row */}
              <div className="mt-8 grid gap-5 border-y border-white/[0.08] py-6 sm:grid-cols-3">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] text-[#6E7D93] uppercase">
                    Client / Project
                  </p>
                  <p className="mt-1.5 text-[14px] text-[#F5F7FA]">
                    {project.caseStudy.clientOrProject}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] text-[#6E7D93] uppercase">
                    Industry
                  </p>
                  <p className="mt-1.5 text-[14px] text-[#F5F7FA]">
                    {project.caseStudy.industry}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] text-[#6E7D93] uppercase">
                    Platform
                  </p>
                  <p className="mt-1.5 text-[14px] text-[#F5F7FA]">
                    {project.caseStudy.platform}
                  </p>
                </div>
              </div>

              {/* Detailed Breakdown */}
              <div className="mt-8 space-y-7">
                <div>
                  <h4 className="text-[12px] font-medium tracking-[0.16em] text-[#4DA3FF] uppercase">
                    Campaign / Project Objective
                  </h4>
                  <p className="mt-2.5 text-[15px] leading-[1.72] text-[#D7E0EC]">
                    {project.caseStudy.objective}
                  </p>
                </div>

                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <h4 className="text-[12px] font-medium tracking-[0.16em] text-[#4DA3FF] uppercase">
                      Marketing Strategy
                    </h4>
                    <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#9BA8BA]">
                      {project.caseStudy.strategy}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-[12px] font-medium tracking-[0.16em] text-[#4DA3FF] uppercase">
                      Creative Approach
                    </h4>
                    <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#9BA8BA]">
                      {project.caseStudy.creativeApproach}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-[12px] font-medium tracking-[0.16em] text-[#4DA3FF] uppercase">
                    Execution
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.caseStudy.execution.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-3 text-[14.5px] leading-[1.65] text-[#D7E0EC]"
                      >
                        <span
                          className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#267BFF]"
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Results Box — strictly transparent, zero invented stats */}
                <div className="rounded-[16px] border border-[#267BFF]/22 bg-[#080B12]/70 p-6">
                  <h4 className="text-[12px] font-medium tracking-[0.16em] text-[#4DA3FF] uppercase">
                    Results &amp; Verification Note
                  </h4>
                  <p className="mt-2.5 text-[15px] leading-[1.68] text-[#F5F7FA]">
                    {project.caseStudy.results}
                  </p>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#9BA8BA]">
                    {project.caseStudy.resultsNote}
                  </p>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/[0.12] px-5 py-2.5 text-[13px] font-medium text-[#C8D3E1] transition-colors hover:border-white/[0.25] hover:text-[#F5F7FA]"
                >
                  Back to Portfolio
                </button>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#267BFF] px-6 py-2.5 text-[13px] font-medium text-[#F5F7FA] transition-colors hover:bg-[#3A89FF]"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
