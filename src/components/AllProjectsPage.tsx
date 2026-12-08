import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, ChevronDown, LayoutGrid, List, Check } from 'lucide-react';
import { PROJECTS, type ArchitecturalProject, type ProjectCategory } from '../data/studio';
import { ArchImage } from './ArchImage';

interface AllProjectsPageProps {
  onBackHome: () => void;
  onSelectProject: (project: ArchitecturalProject) => void;
  onContactClick: () => void;
}

const CATEGORIES: { value: ProjectCategory; label: string }[] = [
  { value: 'Tous', label: 'Tous les types' },
  { value: 'Industriel', label: 'Industriel' },
  { value: 'Architecture professionnelle', label: 'Architecture professionnelle' },
  { value: 'Architecture sportive', label: 'Architecture sportive' },
  { value: 'Propriété résidentielle', label: 'Propriété résidentielle' },
];

const ASPECT_CLASS_MAP: Record<ArchitecturalProject['layoutHint'], string> = {
  panoramic: 'aspect-[16/10]',
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
};

export function AllProjectsPage({
  onBackHome,
  onSelectProject,
  onContactClick,
}: AllProjectsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Tous');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filteredProjects =
    activeCategory === 'Tous'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const activeCategoryLabel =
    CATEGORIES.find((c) => c.value === activeCategory)?.label ?? 'Tous les types';

  const useMasonryFlow = filteredProjects.length > 3;

  return (
    <div className="min-h-screen bg-[#F5F6F7] text-[#2B2E33] pt-24 sm:pt-32 pb-20 sm:pb-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Back Breadcrumb */}
        <div className="mb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[44px] inline-flex items-center gap-2.5 text-xs tracking-[0.08em] text-[#7B7F85] hover:text-[#2B2E33] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Retour à l’accueil</span>
          </button>
        </div>

        {/* Clean Editorial Title */}
        <div className="pb-10 sm:pb-12">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4.25rem] leading-[1.03] font-normal text-[#2B2E33] [text-wrap:balance]">
            Tous les projets
          </h1>
        </div>

        {/* Thin Rule + Filter & View Bar */}
        <div className="border-t border-[#C1C4C8] pt-5 pb-12 sm:pb-14 flex items-end justify-between gap-6">
          {/* Left: Single Project Type Filter Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <span className="block text-[11px] tracking-[0.08em] text-[#7B7F85] mb-1.5">
              Filtrer
            </span>

            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="listbox"
              className="min-h-[40px] inline-flex items-center gap-2.5 text-[15px] sm:text-base font-medium text-[#2B2E33] hover:opacity-75 transition-opacity cursor-pointer"
            >
              <span>
                Type de projet
                {activeCategory !== 'Tous' ? ` : ${activeCategory}` : ''}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#2B2E33] transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.5}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  role="listbox"
                  aria-label="Filtrer par type de projet"
                  className="absolute left-0 top-full mt-2 w-64 bg-[#2B2E33] text-[#F5F6F7] py-1.5 z-30"
                >
                  {CATEGORIES.map((category) => {
                    const isSelected = activeCategory === category.value;
                    const count =
                      category.value === 'Tous'
                        ? PROJECTS.length
                        : PROJECTS.filter((p) => p.category === category.value).length;

                    return (
                      <button
                        key={category.value}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => {
                          setActiveCategory(category.value);
                          setDropdownOpen(false);
                        }}
                        className={`w-full min-h-[42px] px-4 py-2 text-left text-sm flex items-center justify-between transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#F5F6F7] text-[#2B2E33] font-medium'
                            : 'text-[#C1C4C8] hover:bg-[#7B7F85]/20 hover:text-[#F5F6F7]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Check
                            className={`w-3.5 h-3.5 text-[#101B3A] ${
                              isSelected ? 'opacity-100' : 'opacity-0'
                            }`}
                            strokeWidth={1.75}
                          />
                          <span>{category.label}</span>
                        </span>
                        <span
                          className={`text-xs tabular-nums ${
                            isSelected ? 'text-[#7B7F85]' : 'text-[#7B7F85]'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: View Switcher + Count */}
          <div className="flex items-end gap-6 shrink-0">
            <span className="hidden sm:inline-block pb-2 text-xs text-[#7B7F85] tabular-nums">
              {filteredProjects.length}{' '}
              {filteredProjects.length > 1 ? 'projets' : 'projet'}
              {activeCategory !== 'Tous' ? ` · ${activeCategoryLabel}` : ''}
            </span>

            <div>
              <span className="block text-[11px] tracking-[0.08em] text-[#7B7F85] mb-1.5 text-right">
                Vue
              </span>
              <div
                role="group"
                aria-label="Mode d’affichage des projets"
                className="inline-flex items-center gap-1"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  aria-label="Vue en liste"
                  title="Vue en liste"
                  className={`w-10 h-10 flex items-center justify-center transition-colors cursor-pointer ${
                    viewMode === 'list'
                      ? 'bg-[#2B2E33] text-[#EFEDDA]'
                      : 'text-[#7B7F85] hover:text-[#2B2E33]'
                  }`}
                >
                  <List className="w-[18px] h-[18px]" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  aria-label="Vue en grille"
                  title="Vue en grille"
                  className={`w-10 h-10 flex items-center justify-center transition-colors cursor-pointer ${
                    viewMode === 'grid'
                      ? 'bg-[#2B2E33] text-[#EFEDDA]'
                      : 'text-[#7B7F85] hover:text-[#2B2E33]'
                  }`}
                >
                  <LayoutGrid className="w-[18px] h-[18px]" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* List / Index Mode */}
        {viewMode === 'list' ? (
          <div className="border-b border-[#C1C4C8]">
            <div className="hidden md:grid grid-cols-12 gap-6 py-4 border-b border-[#C1C4C8] text-xs tracking-[0.08em] text-[#7B7F85]">
              <div className="col-span-1">N°</div>
              <div className="col-span-5">Projet</div>
              <div className="col-span-2">Type de projet</div>
              <div className="col-span-3">Matériaux</div>
              <div className="col-span-1 text-right">Dossier</div>
            </div>

            <div className="divide-y divide-[#C1C4C8]">
              {filteredProjects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="w-full text-left py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center hover:bg-[#C1C4C8]/25 transition-colors px-3 -mx-3 cursor-pointer group"
                >
                  <div className="md:col-span-1 font-serif text-xl text-[#101B3A] tabular-nums">
                    {project.number}
                  </div>

                  <div className="md:col-span-5 flex items-center gap-5">
                    <div className="w-20 h-14 overflow-hidden bg-[#C1C4C8]/30 shrink-0">
                      <ArchImage
                        src={project.coverImage}
                        alt={project.coverAlt}
                        priority={index < 4}
                        fetchPriority={index < 2 ? 'high' : 'auto'}
                        variant="thumb"
                        fallbackTitle={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div>
                      <p className="font-serif text-2xl text-[#2B2E33] leading-tight group-hover:opacity-75 transition-opacity">
                        {project.title}
                      </p>
                      <p className="text-xs text-[#7B7F85] mt-1">
                        {project.location || project.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-2 text-sm text-[#2B2E33]/85">
                    {project.category}
                  </div>

                  <div className="md:col-span-3 text-xs text-[#7B7F85]">
                    {project.materials.slice(0, 3).join(' · ')}
                  </div>

                  <div className="md:col-span-1 flex items-center md:justify-end gap-1.5 text-xs font-medium text-[#2B2E33]">
                    <span className="group-hover:opacity-75 transition-opacity">Ouvrir</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : useMasonryFlow ? (
          /* Editorial Multi-Column Rhythm Grid */
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 xl:gap-10">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="break-inside-avoid mb-12 sm:mb-14 group"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="w-full text-left block cursor-pointer"
                >
                  <div
                    className={`w-full overflow-hidden bg-[#C1C4C8]/30 ${
                      ASPECT_CLASS_MAP[project.layoutHint]
                    }`}
                  >
                    <ArchImage
                      src={project.coverImage}
                      alt={project.coverAlt}
                      priority={index < 3}
                      fetchPriority={index === 0 ? 'high' : 'auto'}
                      sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 48px), (max-width: 1439px) calc(33.333vw - 64px), 416px"
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-3.5 flex items-baseline justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-2xl sm:text-[1.75rem] leading-[1.15] font-normal text-[#2B2E33] group-hover:opacity-75 transition-opacity">
                        {project.title}
                      </h2>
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
        ) : (
          /* Balanced Row Grid when filtered to <= 3 projects */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 xl:gap-x-10 gap-y-12">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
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
                      priority={index < 3}
                      fetchPriority={index === 0 ? 'high' : 'auto'}
                      sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 48px), (max-width: 1439px) calc(33.333vw - 64px), 416px"
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-3.5 flex items-baseline justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-2xl sm:text-[1.75rem] leading-[1.15] font-normal text-[#2B2E33] group-hover:opacity-75 transition-opacity">
                        {project.title}
                      </h2>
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
        )}

        {/* Centered Minimalist Contact Action */}
        <div className="mt-16 sm:mt-20 flex justify-center">
          <button
            type="button"
            onClick={onContactClick}
            className="min-h-[46px] px-8 py-3.5 border border-[#2B2E33] text-[#2B2E33] text-[13px] tracking-[0.06em] font-medium hover:bg-[#101B3A] hover:border-[#101B3A] hover:text-[#EFEDDA] transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <span>Parlons de votre projet</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
