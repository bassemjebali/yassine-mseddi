import { Instagram, Linkedin, Facebook } from 'lucide-react';
import { STUDIO_INFO } from '../data/studio';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenAllProjects: () => void;
}

function SocialIcon({ id }: { id: string }) {
  if (id === 'instagram') return <Instagram className="w-4 h-4" strokeWidth={1.5} />;
  if (id === 'linkedin') return <Linkedin className="w-4 h-4" strokeWidth={1.5} />;
  return <Facebook className="w-4 h-4" strokeWidth={1.5} />;
}

export function Footer({ onNavigateSection, onOpenAllProjects }: FooterProps) {
  return (
    <footer className="bg-[#2B2E33] text-[#F5F6F7] py-10 sm:py-12">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Compact Primary Row: Brand, Essential Navigation & Discreet Socials */}
        <div className="pb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-8">
          {/* Brand Identity */}
          <div className="shrink-0">
            <a
              href="#accueil"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('accueil');
              }}
              className="font-serif text-xl sm:text-2xl text-[#F5F6F7] tracking-[0.02em] hover:opacity-75 transition-opacity"
            >
              {STUDIO_INFO.wordmark} Architecte
            </a>
            <p className="mt-1 text-xs text-[#7B7F85]">{STUDIO_INFO.city}</p>
          </div>

          {/* Essential Navigation Links (2-col clean mobile grid -> inline desktop) */}
          <nav
            aria-label="Navigation du pied de page"
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-7 gap-y-2.5 text-[13px] text-[#C1C4C8]"
          >
            {[
              { id: 'accueil', label: 'Accueil' },
              { id: 'a-propos', label: 'À propos' },
              { id: 'portfolio', label: 'Portfolio' },
              { id: 'services', label: 'Services' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection(item.id);
                }}
                className="py-1 hover:text-[#F5F6F7] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenAllProjects}
              className="py-1 text-left hover:text-[#F5F6F7] transition-colors whitespace-nowrap cursor-pointer"
            >
              Tous les projets
            </button>
          </nav>

          {/* Discreet Social Icons */}
          <div className="flex items-center gap-2 shrink-0">
            {STUDIO_INFO.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} — ${social.handle}`}
                title={social.handle}
                className="w-10 h-10 border border-[#7B7F85]/50 text-[#C1C4C8] hover:bg-[#EFEDDA] hover:text-[#101B3A] hover:border-[#EFEDDA] transition-colors flex items-center justify-center"
              >
                <SocialIcon id={social.id} />
              </a>
            ))}
          </div>
        </div>

        {/* Compact Contact & Legal Bottom Bar */}
        <div className="pt-6 border-t border-[#7B7F85]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#7B7F85]">
          <a
            href={STUDIO_INFO.phoneHref}
            className="text-[#F5F6F7] hover:opacity-75 transition-opacity tabular-nums"
          >
            {STUDIO_INFO.phoneDisplay}
          </a>

          <p className="shrink-0">
            © {new Date().getFullYear()} {STUDIO_INFO.brandName}
          </p>
        </div>
      </div>
    </footer>
  );
}
