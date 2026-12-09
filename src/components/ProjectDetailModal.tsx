import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, X, ArrowUpRight, Maximize2 } from 'lucide-react';
import { PROJECTS, type ArchitecturalProject } from '../data/studio';
import { IMAGE_MANIFEST } from '../data/imageManifest';
import { ArchImage } from './ArchImage';

interface ProjectDetailModalProps {
  project: ArchitecturalProject;
  onClose: () => void;
  onSelectProject: (project: ArchitecturalProject) => void;
  onInquire: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onSelectProject,
  onInquire,
}: ProjectDetailModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const currentIndex = PROJECTS.findIndex((item) => item.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const coverGalleryIndex = Math.max(
    0,
    project.gallery.findIndex((item) => item.src === project.coverImage)
  );

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setLightboxIndex(null);
  }, [project.id]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) {
        if (e.key === 'Escape') {
          setLightboxIndex(null);
          return;
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIndex(
            (lightboxIndex - 1 + project.gallery.length) % project.gallery.length
          );
          return;
        }
        if (e.key === 'ArrowRight') {
          setLightboxIndex((lightboxIndex + 1) % project.gallery.length);
          return;
        }
      } else {
        if (e.key === 'Escape') onClose();
        if (e.key === 'ArrowLeft') onSelectProject(prevProject);
        if (e.key === 'ArrowRight') onSelectProject(nextProject);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, onClose, onSelectProject, prevProject, nextProject, project.gallery.length]);

  return (
    <motion.div
      ref={scrollContainerRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 bg-[#F5F6F7] text-[#2B2E33] overflow-y-auto"
    >
      {/* Sticky Top Header */}
      <div className="sticky top-0 z-20 bg-[#F5F6F7]/95 backdrop-blur-sm border-b border-[#C1C4C8]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-[#7B7F85] truncate">
            <span className="tabular-nums text-[#101B3A] font-medium">{project.number}</span>
            <span aria-hidden="true">/</span>
            <span className="truncate text-[#2B2E33]">{project.title}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le dossier du projet"
            className="min-h-[44px] px-4 inline-flex items-center gap-2 text-xs tracking-[0.06em] font-medium text-[#2B2E33] hover:opacity-70 transition-opacity cursor-pointer shrink-0"
          >
            <span>Fermer</span>
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Main Project Content */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-20">
        {/* Title & Metadata Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#C1C4C8]">
          <div className="lg:col-span-8">
            <p className="text-xs tracking-[0.1em] text-[#7B7F85] mb-3">{project.category}</p>
            <h2
              id="project-detail-title"
              className="font-serif text-4xl sm:text-5xl lg:text-[4rem] leading-[1.04] font-normal text-[#2B2E33]"
            >
              {project.title}
            </h2>
            <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#7B7F85]">
              {project.subtitle}
            </p>
          </div>

          {(project.location || project.yearLabel || project.surfaceLabel) && (
            <div className="lg:col-span-4 space-y-2 text-xs text-[#7B7F85] lg:text-right">
              {project.location && <p className="text-[#2B2E33] font-medium">{project.location}</p>}
              {project.yearLabel && <p>{project.yearLabel}</p>}
              {project.surfaceLabel && <p>{project.surfaceLabel}</p>}
            </div>
          )}
        </div>

        {/* Cover Image with Lightbox trigger */}
        <div className="mt-10 sm:mt-12 relative group">
          <button
            type="button"
            onClick={() => setLightboxIndex(coverGalleryIndex)}
            aria-label="Agrandir la photographie principale"
            className={`w-full block overflow-hidden bg-[#C1C4C8]/30 cursor-pointer text-left ${
              project.layoutHint === 'landscape'
                ? 'aspect-[4/3] sm:aspect-[3/2]'
                : 'aspect-[16/10] sm:aspect-[16/9]'
            }`}
          >
            <ArchImage
              src={project.coverImage}
              alt={project.coverAlt}
              priority
              fetchPriority="high"
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), (max-width: 1439px) calc(100vw - 112px), 1328px"
              fallbackTitle={project.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
            />
          </button>
          <span className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 absolute bottom-4 right-4 bg-[#2B2E33] text-[#F5F6F7] px-3 py-1.5 text-[11px] tracking-[0.05em]">
            <Maximize2 className="w-3 h-3" strokeWidth={1.5} />
            <span>Plein écran</span>
          </span>
        </div>

        {/* Concept & Technical Details */}
        <div className="mt-14 sm:mt-20 space-y-10">
          <div className="max-w-4xl">
            <h3 className="text-xs tracking-[0.1em] text-[#7B7F85] mb-4">
              Parti architectural &amp; concept
            </h3>
            <div className="space-y-5">
              {project.concept.split('\n\n').map((paragraph, index) => (
                <p
                  key={index}
                  className="font-serif text-2xl sm:text-[1.65rem] leading-[1.48] text-[#2B2E33]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12 pt-8 border-t border-[#C1C4C8]">
            <div>
              <h4 className="text-xs tracking-[0.08em] text-[#7B7F85] mb-3">
                Écriture extérieure
              </h4>
              <p className="text-[15px] leading-[1.7] text-[#2B2E33]/80">
                {project.exteriorDetails}
              </p>
            </div>
            <div>
              <h4 className="text-xs tracking-[0.08em] text-[#7B7F85] mb-3">
                Espaces intérieurs
              </h4>
              <p className="text-[15px] leading-[1.7] text-[#2B2E33]/80">
                {project.interiorDetails}
              </p>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="mt-16 sm:mt-24 pt-12 border-t border-[#C1C4C8]">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs tracking-[0.1em] text-[#7B7F85]">
              Galerie photographique
            </h3>
            <span className="text-xs text-[#7B7F85]">
              Cliquez sur une image pour l’ouvrir en plein écran
            </span>
          </div>

          {(() => {
            const indexedGallery = project.gallery.map((item, idx) => ({ item, idx }));
            const allPortraitItems = indexedGallery.filter(({ item }) => item.aspect === '9/16');
            const portraitItems = allPortraitItems.length >= 2 ? allPortraitItems : [];
            const standardItems =
              portraitItems.length >= 2
                ? indexedGallery.filter(({ item }) => item.aspect !== '9/16')
                : indexedGallery;
            const hasMixedPortraitSection = portraitItems.length > 0 && standardItems.length > 0;

            const nonUltraWideStandardCount = standardItems.filter(({ item }) => {
              const m = IMAGE_MANIFEST[item.src];
              return !(m && m.width / m.height >= 2.5);
            }).length;

            return (
              <div className="space-y-8 lg:space-y-12">
                {standardItems.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
                    {standardItems.map(({ item, idx }, standardIdx) => {
                      const itemMeta = IMAGE_MANIFEST[item.src];
                      const isUltraWide = Boolean(
                        itemMeta && itemMeta.width / itemMeta.height >= 2.5
                      );
                      const isLeadWide =
                        !isUltraWide &&
                        !hasMixedPortraitSection &&
                        standardIdx === 0 &&
                        nonUltraWideStandardCount % 2 === 1 &&
                        (itemMeta?.width ?? 0) >= 1000;
                      const spanFullRow = isUltraWide || isLeadWide;
                      return (
                        <figure
                          key={`${item.src}-${idx}`}
                          className={`space-y-3 group ${spanFullRow ? 'md:col-span-2' : ''}`}
                        >
                          <button
                            type="button"
                            onClick={() => setLightboxIndex(idx)}
                            aria-label={`Agrandir : ${item.caption}`}
                            className={`w-full block overflow-hidden bg-[#C1C4C8]/30 cursor-pointer ${
                              isUltraWide
                                ? (itemMeta?.height ?? 516) <= 300
                                  ? 'aspect-[1920/285]'
                                  : (itemMeta?.height ?? 516) <= 360
                                    ? 'aspect-[1920/312]'
                                    : (itemMeta?.height ?? 516) <= 420
                                      ? 'aspect-[1920/382]'
                                      : 'aspect-[1920/516]'
                                : isLeadWide
                                  ? itemMeta && itemMeta.width / itemMeta.height < 1.35
                                    ? 'aspect-[4/3]'
                                    : 'aspect-[16/10]'
                                  : hasMixedPortraitSection
                                    ? 'aspect-[16/10]'
                                    : item.aspect === '9/16'
                                      ? 'aspect-[9/16]'
                                      : item.aspect === '3/4'
                                        ? 'aspect-[3/4]'
                                        : item.aspect === '1/1'
                                          ? 'aspect-square'
                                          : item.aspect === '16/9'
                                            ? 'aspect-[16/9]'
                                            : 'aspect-[4/3]'
                            }`}
                          >
                            <ArchImage
                              src={item.src}
                              alt={item.alt}
                              sizes={
                                spanFullRow
                                  ? '(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), (max-width: 1439px) calc(100vw - 112px), 1328px'
                                  : '(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 48px), (max-width: 1439px) calc(50vw - 80px), 640px'
                              }
                              fallbackTitle={project.title}
                              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                            />
                          </button>
                          <figcaption className="text-xs text-[#7B7F85]">{item.caption}</figcaption>
                        </figure>
                      );
                    })}
                  </div>
                )}

                {portraitItems.length > 0 && (
                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 ${
                      portraitItems.length >= 3 ? 'lg:grid-cols-3' : ''
                    } gap-8 lg:gap-10 items-start`}
                  >
                    {portraitItems.map(({ item, idx }) => (
                      <figure key={`${item.src}-${idx}`} className="space-y-3 group">
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          aria-label={`Agrandir : ${item.caption}`}
                          className="w-full block overflow-hidden bg-[#C1C4C8]/30 aspect-[9/16] cursor-pointer"
                        >
                          <ArchImage
                            src={item.src}
                            alt={item.alt}
                            sizes={
                              portraitItems.length >= 3
                                ? '(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 48px), (max-width: 1439px) calc(33.333vw - 64px), 416px'
                                : '(max-width: 639px) calc(100vw - 40px), (max-width: 1439px) calc(50vw - 80px), 640px'
                            }
                            fallbackTitle={project.title}
                            className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                          />
                        </button>
                        <figcaption className="text-xs text-[#7B7F85]">{item.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}
        </div>

        {/* Inquiry & Project Navigation */}
        <div className="mt-16 sm:mt-24 pt-10 border-t border-[#C1C4C8] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
          <div className="flex items-center justify-between sm:justify-start gap-6">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="min-h-[44px] inline-flex items-center gap-2 text-xs tracking-[0.06em] text-[#7B7F85] hover:text-[#2B2E33] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              <span>{prevProject.title}</span>
            </button>

            <span aria-hidden="true" className="text-[#C1C4C8]">
              |
            </span>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="min-h-[44px] inline-flex items-center gap-2 text-xs tracking-[0.06em] text-[#7B7F85] hover:text-[#2B2E33] transition-colors cursor-pointer"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          <button
            type="button"
            onClick={onInquire}
            className="min-h-[44px] px-6 py-3 bg-[#2B2E33] text-[#F5F6F7] border border-[#2B2E33] text-[13px] tracking-[0.05em] font-semibold hover:bg-[#101B3A] hover:border-[#101B3A] hover:text-[#EFEDDA] transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <span>Discuter d’un projet similaire</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Fullscreen Image Lightbox — Darkroom View */}
      <AnimatePresence>
        {lightboxIndex !== null && project.gallery[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-[#2B2E33] text-[#F5F6F7] flex flex-col justify-between p-5 sm:p-8 lg:p-12"
            role="dialog"
            aria-modal="true"
            aria-label="Visionneuse photographique plein écran"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="text-xs tracking-[0.08em] text-[#C1C4C8] tabular-nums">
                <span className="text-[#EFEDDA]">
                  {String(lightboxIndex + 1).padStart(2, '0')}
                </span>{' '}
                / {String(project.gallery.length).padStart(2, '0')} —{' '}
                <span className="text-[#F5F6F7]">{project.title}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fermer la visionneuse"
                className="min-h-[44px] px-3 inline-flex items-center gap-2 text-xs text-[#F5F6F7] hover:opacity-75 transition-opacity cursor-pointer"
              >
                <span>Fermer</span>
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 flex items-center justify-center my-6 overflow-hidden">
              <ArchImage
                src={project.gallery[lightboxIndex].src}
                alt={project.gallery[lightboxIndex].alt}
                priority
                fetchPriority="high"
                sizes="95vw"
                fallbackTitle={project.title}
                className="max-h-[75vh] h-auto w-auto max-w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-6 border-t border-[#7B7F85]/35 pt-4">
              <p className="text-xs sm:text-sm text-[#C1C4C8]">
                {project.gallery[lightboxIndex].caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + project.gallery.length) % project.gallery.length
                    )
                  }
                  aria-label="Image précédente"
                  className="w-11 h-11 border border-[#7B7F85]/50 flex items-center justify-center text-[#F5F6F7] hover:bg-[#EFEDDA] hover:text-[#101B3A] hover:border-[#EFEDDA] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % project.gallery.length)
                  }
                  aria-label="Image suivante"
                  className="w-11 h-11 border border-[#7B7F85]/50 flex items-center justify-center text-[#F5F6F7] hover:bg-[#EFEDDA] hover:text-[#101B3A] hover:border-[#EFEDDA] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
