import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onOpenTeamPage: () => void;
}

interface StudioServiceItem {
  number: string;
  title: string;
  description: string;
}

const WHITE_LABEL_SERVICES: StudioServiceItem[] = [
  {
    number: '01',
    title: 'Mise au propre et dessin 2D/3D',
    description: 'Saisie de plans, coupes, façades et carnets de détails.',
  },
  {
    number: '02',
    title: 'Développement de phases (ESQ, APS, APD, PC, DCE)',
    description:
      "Montage de dossiers administratifs (Permis de Construire) et élaboration de dossiers techniques d'exécution.",
  },
  {
    number: '03',
    title: 'Modélisation et Rendu',
    description:
      'Maquettes numériques, images de synthèse photoréalistes et animations pour valoriser vos concours et présentations clients.',
  },
];

export function ServicesSection({ onOpenTeamPage }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-[#2B2E33] text-[#F5F6F7] py-16 sm:py-24 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Separate Editorial Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pb-10 sm:pb-14 border-b border-[#7B7F85]/35"
        >
          <div className="lg:col-span-5">
            <h2 className="font-serif text-[2.75rem] sm:text-6xl lg:text-[4.5rem] leading-[1.02] tracking-[-0.015em] font-medium text-[#F5F6F7] [text-wrap:balance]">
              Nos services
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pb-1">
            <p className="text-[15px] sm:text-base lg:text-[17px] leading-[1.75] text-[#C1C4C8] max-w-2xl lg:ml-auto">
              Nous intervenons en marque blanche, comme une extension directe de votre propre
              agence, sur les phases chronophages de vos projets :
            </p>
          </div>
        </motion.div>

        {/* Three Services — Hairline-Separated Architectural Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#7B7F85]/35 border-b border-[#7B7F85]/35">
          {WHITE_LABEL_SERVICES.map((service, index) => (
            <motion.article
              key={service.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="py-8 sm:py-10 lg:py-12 lg:px-10 first:lg:pl-0 last:lg:pr-0 min-w-0"
            >
              <span className="block font-serif text-lg sm:text-xl tabular-nums text-[#EFEDDA]/85">
                {service.number}
              </span>

              <h3 className="mt-2.5 sm:mt-4 font-serif text-[1.65rem] sm:text-[1.85rem] lg:text-[1.95rem] leading-[1.18] font-normal text-[#F5F6F7] [text-wrap:balance]">
                {service.title}
              </h3>

              <p className="mt-3 sm:mt-4 text-[15px] leading-[1.7] text-[#C1C4C8]">
                {service.description}
              </p>
            </motion.article>
          ))}
        </div>

        {/* Bottom Team Button */}
        <div className="mt-10 sm:mt-12 flex justify-center">
          <button
            type="button"
            onClick={onOpenTeamPage}
            className="min-h-[46px] px-8 py-3.5 border border-[#C1C4C8] text-[#F5F6F7] text-[13px] tracking-[0.06em] font-medium hover:bg-[#EFEDDA] hover:text-[#101B3A] hover:border-[#EFEDDA] transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer group"
          >
            <span>Notre équipe</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
