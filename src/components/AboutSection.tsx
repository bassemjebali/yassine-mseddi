import { motion } from 'motion/react';
import { STUDIO_INFO } from '../data/studio';

export function AboutSection() {
  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="a-propos"
      className="bg-[#F5F6F7] text-[#2B2E33] pt-20 pb-14 md:py-32 lg:py-40 md:border-b border-[#C1C4C8]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[900px] mx-auto"
        >
          {/* Large Centered Heading */}
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.1] font-normal text-[#2B2E33] text-center [text-wrap:balance]">
            {STUDIO_INFO.wordmark} Architecte
          </h2>

          {/* Elegant Subtitle Underneath */}
          <p className="mt-6 sm:mt-8 font-serif text-xl sm:text-2xl lg:text-[1.65rem] leading-[1.4] text-[#2B2E33] text-center [text-wrap:balance]">
            <span className="text-[#7B7F85] italic">Notre Vision :</span> L&apos;Harmonie entre
            Héritage et Modernité.
          </p>

          {/* Wide Structured Paragraph with Selective Bold Emphasis */}
          <p className="mt-10 sm:mt-12 text-[15px] sm:text-base lg:text-[17px] leading-[1.85] text-[#2B2E33]/80 text-left">
            Basée à <strong className="font-semibold text-[#2B2E33]">Sfax en Tunisie</strong>,
            l&apos;agence{' '}
            <strong className="font-semibold text-[#2B2E33]">Yassine Mseddi Architecte</strong>{' '}
            conçoit des espaces qui racontent une histoire et s&apos;intègrent naturellement à leur
            environnement. Profondément attachés à{' '}
            <strong className="font-semibold text-[#2B2E33]">
              l&apos;identité méditerranéenne
            </strong>{' '}
            et inspirés par les grandes figures de l&apos;architecture contemporaine et organique,
            nous cherchons le point d&apos;équilibre parfait entre{' '}
            <strong className="font-semibold text-[#2B2E33]">
              la mémoire des lieux et l&apos;innovation spatiale
            </strong>
            . De la{' '}
            <strong className="font-semibold text-[#2B2E33]">
              restauration minutieuse du patrimoine
            </strong>{' '}
            (tels que les Borjs traditionnels) à la conception de structures modernes aux lignes
            audacieuses, notre approche se veut à la fois{' '}
            <strong className="font-semibold text-[#2B2E33]">
              sculpturale, fonctionnelle et durable
            </strong>
            .
          </p>

          {/* Discreet Centered Contact Button */}
          <div className="mt-12 sm:mt-14 flex justify-center">
            <button
              type="button"
              onClick={scrollToContact}
              className="min-h-[46px] px-9 py-3.5 border border-[#2B2E33] text-[#2B2E33] text-[13px] tracking-[0.06em] font-medium hover:bg-[#101B3A] hover:border-[#101B3A] hover:text-[#EFEDDA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Parlons de votre projet
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
