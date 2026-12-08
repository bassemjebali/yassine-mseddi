import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ArchitecturalProject } from '../data/studio';
import { ArchImage } from './ArchImage';

interface PortfolioSectionProps {
  onSelectProject: (project: ArchitecturalProject) => void;
  onOpenAllProjects: () => void;
}

export function PortfolioSection({
  onSelectProject,
  onOpenAllProjects,
}: PortfolioSectionProps) {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <section
      id="portfolio"
      className="bg-[#F5F6F7] text-[#2B2E33] pt-2 pb-20 md:py-28 lg:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Clean Editorial Section Header — hidden on mobile only */}
        <div className="hidden md:flex md:flex-row md:items-end justify-between gap-6 pb-12 md:pb-14 border-b border-[#C1C4C8]">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.12em] text-[#7B7F85] mb-4">
              Sélection d’œuvres & études architecturales
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] font-normal text-[#2B2E33] [text-wrap:balance]">
              Projets choisis
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenAllProjects}
            className="min-h-[44px] px-5 py-2.5 border border-[#C1C4C8] text-[13px] tracking-[0.06em] font-medium text-[#2B2E33] hover:border-[#101B3A] hover:bg-[#101B3A] hover:text-[#EFEDDA] transition-colors inline-flex items-center gap-2.5 self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <span>Tous les projets</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </button>
        </div>

        {/* 3 Selected Projects — Matching All Projects Card Design */}
        <div className="mt-0 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 xl:gap-x-10 gap-y-12">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="w-full text-left block cursor-pointer"
              >
                <div className="w-full overflow-hidden bg-[#C1C4C8]/30 aspect-[4/3]">
                  <ArchImage
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fetchPriority="auto"
                    sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 48px), (max-width: 1439px) calc(33.333vw - 64px), 416px"
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-3.5 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-[1.75rem] leading-[1.15] font-normal text-[#2B2E33] group-hover:opacity-75 transition-opacity">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#7B7F85]">
                      {project.category}
                      {project.location ? ` · ${project.location.split('·')[0].trim()}` : ''}
                    </p>
                  </div>

                  <ArrowUpRight
                    className="w-4 h-4 text-[#7B7F85] group-hover:text-[#101B3A] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                    strokeWidth={1.5}
                  />
                </div>
              </button>
            </motion.article>
          ))}
        </div>

        {/* Centered Minimalist Archive Action */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-[#C1C4C8] flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-[#7B7F85]">
            Découvrez l’ensemble des réalisations résidentielles et études architecturales du
            studio.
          </p>

          <button
            type="button"
            onClick={onOpenAllProjects}
            className="min-h-[48px] px-8 py-3.5 bg-[#2B2E33] text-[#F5F6F7] border border-[#2B2E33] text-[13px] tracking-[0.06em] font-semibold hover:bg-[#101B3A] hover:border-[#101B3A] hover:text-[#EFEDDA] transition-colors inline-flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Tous les projets</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </section>
  );
}
