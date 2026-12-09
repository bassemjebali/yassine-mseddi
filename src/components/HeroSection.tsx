import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { HERO_MEDIA, STUDIO_INFO } from '../data/studio';
import { ArchImage } from './ArchImage';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="accueil"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#2B2E33] flex flex-col justify-end"
    >
      {/* Full-bleed Architectural Photography with subtle scroll depth */}
      <motion.div
        style={prefersReducedMotion ? undefined : { scale: imageScale, y: imageY }}
        className="absolute inset-0 will-change-transform"
      >
        <ArchImage
          src={HERO_MEDIA.src}
          alt={HERO_MEDIA.alt}
          priority
          fetchPriority="high"
          sizes="100vw"
          fallbackTitle={STUDIO_INFO.brandName}
          className="w-full h-full object-cover object-[52%_50%] md:object-center"
        />
      </motion.div>

      {/* Measured architectural twilight gradient veil for crisp luminance & legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#16181C]/75 via-[#2B2E33]/25 to-[#16181C]/35 pointer-events-none"
      />

      {/* Bottom Clean Magazine Composition */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 pb-10 sm:pb-14 lg:pb-16 pt-32">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-12">
          {/* Oversized Display Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs sm:text-[13px] tracking-[0.14em] text-[#EFEDDA]/90 mb-3.5 font-medium">
              {STUDIO_INFO.brandName}
            </p>
            <h1 className="font-serif text-[2.65rem] sm:text-[3.9rem] lg:text-[5.25rem] leading-[1.01] tracking-[-0.012em] text-[#F5F6F7] font-normal [text-wrap:balance]">
              {STUDIO_INFO.statement}
            </h1>
          </motion.div>

          {/* Primary Luxury CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="shrink-0"
          >
            <button
              type="button"
              onClick={() => scrollToSection('#contact')}
              className="min-h-[48px] px-7 py-3.5 bg-[#F5F6F7] text-[#2B2E33] border border-[#F5F6F7] text-[13px] tracking-[0.06em] font-semibold hover:bg-[#101B3A] hover:text-[#EFEDDA] hover:border-[#101B3A] transition-colors inline-flex items-center gap-3 whitespace-nowrap shrink-0 cursor-pointer group"
            >
              <span>Nous contacter</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
