import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FileText } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="projects"
      className="surface-grain relative bg-[#080B12] py-24 md:py-32 hairline-t"
      aria-labelledby="projects-heading"
    >
      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Heading + Category Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-[720px]">
            <p className="text-[12px] font-medium tracking-[0.18em] text-[#4DA3FF] uppercase">
              Featured Projects &amp; Case Studies
            </p>
            <h2
              id="projects-heading"
              className="mt-4 font-sans text-[clamp(2.2rem,4.5vw,3.7rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-[#F5F7FA]"
            >
              Selected Work &amp; Campaign Frameworks.
            </h2>
          </div>

          <p className="max-w-[390px] text-[15px] leading-[1.66] text-[#9BA8BA]">
            Live client websites alongside clearly labeled case study templates ready to populate with verified campaign results — zero invented figures.
          </p>
        </motion.div>

        {/* Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-10 flex gap-2 overflow-x-auto pb-2 no-scrollbar border-b border-white/[0.08]"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const slug = category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
            return (
              <button
                key={category}
                id={`project-filter-${slug}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`relative shrink-0 px-4 py-2.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive ? 'text-[#F5F7FA]' : 'text-[#9BA8BA] hover:text-[#F5F7FA]'
                }`}
              >
                {category}
                {isActive && (
                  <motion.span
                    layoutId="project-filter-underline"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    className="absolute inset-x-2 bottom-[-1px] h-[2px] rounded-full bg-[#267BFF]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Project Grid — editorial feature rhythm */}
        <motion.div
          layout
          className="mt-12 grid gap-8 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isLeadFeature = selectedCategory === 'All' && index < 2;
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`editorial-card group flex flex-col overflow-hidden rounded-[22px] ${
                    isLeadFeature ? 'md:col-span-2 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  {/* Visual Preview */}
                  <div
                    onClick={() => onSelectProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    aria-label={`Open case study details for ${project.title}`}
                    className={`relative cursor-pointer overflow-hidden bg-[#101521] ${
                      isLeadFeature ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px]' : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080B12]/70 via-[#080B12]/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60"
                    />

                    {/* Subtle top-left status label */}
                    <span
                      className={`absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-medium tracking-[0.06em] backdrop-blur-md ${
                        project.isTemplate
                          ? 'border border-white/[0.18] bg-[#080B12]/72 text-[#C8D3E1]'
                          : 'border border-[#4DA3FF]/35 bg-[#080B12]/78 text-[#4DA3FF]'
                      }`}
                    >
                      {project.isTemplate ? (
                        <FileText className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4DA3FF]" aria-hidden="true" />
                      )}
                      {project.statusLabel}
                    </span>
                  </div>

                  {/* Content Column */}
                  <div
                    className={`flex flex-col justify-between p-7 sm:p-9 ${
                      isLeadFeature ? 'lg:col-span-5 lg:p-10' : 'flex-1'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] font-medium tracking-[0.12em] text-[#9BA8BA] uppercase">
                        <span className="text-[#4DA3FF]">{project.category}</span>
                      </div>

                      <h3 className="mt-3 font-sans text-[24px] sm:text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#F5F7FA]">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left transition-colors hover:text-[#4DA3FF]"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-1.5 text-[14px] font-medium text-[#C8D3E1]">
                        {project.subtitle}
                      </p>

                      <p className="mt-4 text-[14.5px] leading-[1.68] text-[#9BA8BA]">
                        {project.summary}
                      </p>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.platforms.map((platform) => (
                          <span
                            key={platform}
                            className="rounded-full border border-white/[0.08] bg-[#080B12]/65 px-3 py-1 text-[12px] text-[#9BA8BA]"
                          >
                            {platform}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Row */}
                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                      <button
                        id={`project-open-${project.id}`}
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="group/btn inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-5 py-2.5 text-[13px] font-medium text-[#F5F7FA] border border-white/[0.1] transition-all hover:bg-[#267BFF] hover:border-[#267BFF]"
                      >
                        <span>{project.isTemplate ? 'Preview Template' : 'View Case Study'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>

                      {project.liveUrl && (
                        <a
                          id={`project-visit-${project.id}`}
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] px-5 py-2.5 text-[13px] font-medium text-[#C8D3E1] transition-colors hover:border-[#4DA3FF]/45 hover:text-[#F5F7FA]"
                        >
                          <span>Visit Website</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
