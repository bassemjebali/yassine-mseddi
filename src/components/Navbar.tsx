import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Instagram, Linkedin, Facebook, Menu, X, Phone, MessageCircle } from 'lucide-react';
import { STUDIO_INFO } from '../data/studio';

interface NavbarProps {
  activeSection: string;
  forceSolidHeader?: boolean;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil', id: 'accueil' },
  { href: '#services', label: 'Nos services', id: 'services' },
  { href: '#portfolio', label: 'Portfolio', id: 'portfolio' },
  { href: '#a-propos', label: 'À propos', id: 'a-propos' },
  { href: '#contact', label: 'Contact', id: 'contact' },
];

function SocialIcon({ id }: { id: string }) {
  if (id === 'instagram') return <Instagram className="w-4 h-4" strokeWidth={1.5} />;
  if (id === 'linkedin') return <Linkedin className="w-4 h-4" strokeWidth={1.5} />;
  return <Facebook className="w-4 h-4" strokeWidth={1.5} />;
}

export function Navbar({
  activeSection,
  forceSolidHeader = false,
  onNavigateSection,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  const isOverHero = false;
  void forceSolidHeader;
  void scrolled;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          isOverHero
            ? 'bg-[#2B2E33]/55 backdrop-blur-[2px] text-[#F5F6F7] border-b border-[#C1C4C8]/25'
            : 'bg-[#F5F6F7]/95 backdrop-blur-sm text-[#2B2E33] border-b border-[#C1C4C8]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 h-16 md:h-20 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Official Brand Logo */}
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('accueil');
            }}
            aria-label="Yassine Mseddi Architecte — Accueil"
            className="inline-flex items-center shrink-0 py-1"
          >
            <img
              src="/assets/yassinelogof.webp"
              alt="Yassine Mseddi Architecte"
              width={1079}
              height={185}
              decoding="async"
              fetchPriority="high"
              className="h-7 sm:h-8 md:h-7 lg:h-9 xl:h-10 w-auto max-w-[180px] sm:max-w-[210px] lg:max-w-none object-contain object-left block select-none"
            />
          </a>

          {/* Zone 2: Concise Navigation Links */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center md:gap-4 lg:gap-8 xl:gap-10"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative py-2 text-[13px] tracking-[0.06em] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isOverHero
                      ? isActive
                        ? 'text-[#F5F6F7]'
                        : 'text-[#C1C4C8] hover:text-[#F5F6F7]'
                      : isActive
                        ? 'text-[#2B2E33]'
                        : 'text-[#7B7F85] hover:text-[#2B2E33]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-1 h-px transition-transform duration-200 origin-left ${
                      isOverHero ? 'bg-[#EFEDDA]' : 'bg-[#101B3A]'
                    } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Discreet Social Links & Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hidden md:flex items-center gap-1">
              {STUDIO_INFO.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} — ${social.handle}`}
                  title={social.handle}
                  className={`w-9 h-9 flex items-center justify-center transition-colors ${
                    isOverHero
                      ? 'text-[#C1C4C8] hover:text-[#F5F6F7]'
                      : 'text-[#7B7F85] hover:text-[#2B2E33]'
                  }`}
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              className={`md:hidden w-11 h-11 flex items-center justify-center -mr-2 transition-opacity hover:opacity-75 ${
                isOverHero ? 'text-[#F5F6F7]' : 'text-[#2B2E33]'
              }`}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-[#2B2E33] text-[#F5F6F7] pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto md:hidden"
          >
            <div>
              <p className="text-xs tracking-[0.12em] text-[#C1C4C8] mb-6">
                {STUDIO_INFO.brandName}
              </p>

              <nav
                aria-label="Navigation mobile"
                className="flex flex-col border-t border-[#7B7F85]/35"
              >
                {NAV_LINKS.map((link, index) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className="flex items-baseline justify-between py-4 border-b border-[#7B7F85]/35 font-serif text-3xl text-[#F5F6F7] active:bg-[#7B7F85]/15"
                  >
                    <span>{link.label}</span>
                    <span className="font-sans text-xs text-[#EFEDDA]/80 tabular-nums">
                      0{index + 1}
                    </span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-8 space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={STUDIO_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-3 bg-[#F5F6F7] text-[#2B2E33] border border-[#F5F6F7] text-xs tracking-[0.06em] font-semibold flex items-center justify-center gap-2 hover:bg-[#2B2E33] hover:text-[#F5F6F7] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="min-h-[44px] px-4 py-3 bg-transparent border border-[#7B7F85]/60 text-[#F5F6F7] text-xs tracking-[0.06em] font-medium flex items-center justify-center gap-2 hover:border-[#F5F6F7] transition-colors"
                >
                  <Phone className="w-4 h-4" strokeWidth={1.5} />
                  <span>Appeler</span>
                </a>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#7B7F85]/35">
                <span className="text-xs text-[#C1C4C8]">{STUDIO_INFO.city}</span>
                <div className="flex items-center gap-2">
                  {STUDIO_INFO.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} — ${social.handle}`}
                      className="w-10 h-10 flex items-center justify-center text-[#C1C4C8] border border-[#7B7F85]/50 hover:border-[#F5F6F7] hover:text-[#F5F6F7] transition-colors"
                    >
                      <SocialIcon id={social.id} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
