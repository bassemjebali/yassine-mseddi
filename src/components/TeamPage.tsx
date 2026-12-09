import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, User } from 'lucide-react';

interface TeamPageProps {
  onBackHome: () => void;
  onContactClick: () => void;
}

interface TeamMemberProfile {
  number: string;
  name: string;
  role: string;
  image: string;
  objectPositionClass?: string;
  wrapperClassName?: string;
}

const TEAM_MEMBERS: TeamMemberProfile[] = [
  {
    number: '01',
    name: 'Yassine Mseddi',
    role: 'Architecte principal',
    image: '/assets/aistudio/Capture_d__cran_2026-12-09_205328_e4f9fc6b.png',
  },
  {
    number: '02',
    name: 'Mohamed Ali DAMMAK',
    role: 'Architecte Senior',
    image: '/assets/aistudio/Capture_d__cran_2026-12-09_205337_79c5e7af.png',
  },
  {
    number: '03',
    name: 'Tayma SMAOUI',
    role: 'Architecte d’intérieur',
    image: '/assets/aistudio/Capture_d__cran_2026-12-09_205555_13ed6d73.png',
    wrapperClassName: 'scale-[1.015]',
  },
  {
    number: '04',
    name: 'Mariem Kachour',
    role: 'Architecte d’intérieur',
    image: '/assets/aistudio/Capture_d__cran_2026-12-09_205308_c8d28150.png',
  },
  {
    number: '05',
    name: 'Hadil Lajmi',
    role: 'Architecte Senior',
    image: '/assets/aistudio/Capture_d__cran_2026-12-09_205241_49357636.png',
    objectPositionClass: 'object-[center_40%]',
  },
];

function TeamPortrait({
  src,
  alt,
  priority,
  objectPositionClass = 'object-top',
}: {
  src: string;
  alt: string;
  priority: boolean;
  objectPositionClass?: string;
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex items-center justify-center bg-[#C1C4C8]/25 border border-[#C1C4C8] text-[#7B7F85]"
      >
        <User className="w-10 h-10 opacity-60" strokeWidth={1.1} aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${objectPositionClass} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]`}
    />
  );
}

export function TeamPage({ onBackHome, onContactClick }: TeamPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="min-h-screen bg-[#F5F6F7] text-[#2B2E33] pt-24 sm:pt-32 pb-20 sm:pb-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Discreet Back Link */}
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

        {/* 1. Editorial Introduction */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pb-12 sm:pb-16 border-b border-[#C1C4C8]"
        >
          <p className="text-xs tracking-[0.12em] text-[#7B7F85] mb-4">
            Atelier d’architecture · Sfax, Tunisie
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[4rem] leading-[1.04] font-normal text-[#2B2E33] max-w-4xl [text-wrap:balance]">
            Notre Équipe : Une Synergie Créative
          </h1>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
            <p className="lg:col-span-6 text-[15px] sm:text-base lg:text-[17px] leading-[1.8] text-[#2B2E33]/85">
              L&apos;agence est dirigée par Yassine Mseddi, architecte indépendant dûment inscrit à
              l&apos;Ordre des Architectes de Tunisie (OAT). Animé par une passion pour le détail
              constructif et les géométries expressives, il insuffle la direction artistique et
              technique de chaque ouvrage.
            </p>

            <p className="lg:col-span-6 text-[15px] sm:text-base lg:text-[17px] leading-[1.8] text-[#2B2E33]/85">
              L&apos;agence s&apos;appuie au quotidien sur une équipe pluridisciplinaire et
              dynamique de deux jeunes architectes collaborateurs et de deux architectes
              d’intérieur. Ce pôle créatif permet de croiser les regards, d&apos;allier rigueur
              technique et fraîcheur conceptuelle, et de garantir à nos clients une très grande
              réactivité à toutes les étapes de leur projet.
            </p>
          </div>
        </motion.section>

        {/* 2. Team Gallery — Five Individual Profiles */}
        <section aria-label="Membres de l’équipe" className="mt-12 sm:mt-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 xl:gap-x-10 gap-y-12 sm:gap-y-16">
            {TEAM_MEMBERS.map((member, index) => (
              <motion.article
                key={member.number}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group w-full max-w-[290px] mx-auto sm:mx-0"
              >
                <div className="w-full overflow-hidden bg-[#C1C4C8]/30 aspect-square">
                  <div className={`w-full h-full ${member.wrapperClassName ?? ''}`}>
                    <TeamPortrait
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      priority={index < 3}
                      objectPositionClass={member.objectPositionClass}
                    />
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl sm:text-[1.75rem] leading-[1.15] font-normal text-[#2B2E33]">
                      {member.name}
                    </h2>
                    <p className="mt-1 text-xs sm:text-[13px] text-[#7B7F85]">{member.role}</p>
                  </div>

                  <span className="text-xs text-[#101B3A] font-medium tabular-nums shrink-0">
                    {member.number}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Discreet Bottom Navigation / Contact Action */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-[#C1C4C8] flex flex-col sm:flex-row items-center justify-between gap-6">
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[44px] inline-flex items-center gap-2.5 text-xs tracking-[0.08em] text-[#7B7F85] hover:text-[#2B2E33] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            <span>Retour au site principal</span>
          </button>

          <button
            type="button"
            onClick={onContactClick}
            className="min-h-[46px] px-8 py-3.5 border border-[#2B2E33] text-[#2B2E33] text-[13px] tracking-[0.06em] font-medium hover:bg-[#101B3A] hover:border-[#101B3A] hover:text-[#EFEDDA] transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Parlons de votre projet</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
