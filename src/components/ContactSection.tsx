import { motion } from 'motion/react';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';

const STUDIO_CONTACT = {
  email: 'mseddi_yassine@hotmail.com',
  emailHref: 'mailto:mseddi_yassine@hotmail.com',
  phoneDisplay: '+216 55 77 44 91',
  phoneHref: 'tel:+21655774491',
  whatsappHref: 'https://wa.me/21655774491',
  addressLine1: 'Route de Lafrane à 3 Km du centre ville.',
  addressLine2: 'Immeuble ELYOSR App 3-3',
  postalCode: '3062',
  city: 'Sfax',
  country: 'Tunisie',
  mapsEmbedSrc:
    'https://maps.google.com/maps?q=QP5J%2BWJ%2C%20Sfax%2C%20Tunisia&t=&z=16&ie=UTF8&iwloc=&output=embed',
  directionsHref:
    'https://www.google.com/maps/dir/?api=1&destination=QP5J%2BWJ%2C%20Sfax%2C%20Tunisia',
};

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#F5F6F7] text-[#2B2E33] py-16 sm:py-24 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Editorial Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="pb-10 sm:pb-14 border-b border-[#C1C4C8] flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <h2 className="font-serif text-[2.75rem] sm:text-6xl lg:text-[4.5rem] leading-[1.02] tracking-[-0.015em] font-medium text-[#2B2E33] [text-wrap:balance]">
            Contact
          </h2>

          <p className="text-xs tracking-[0.12em] text-[#7B7F85] sm:pb-1.5">
            Sfax, Tunisie
          </p>
        </motion.div>

        {/* Two-Column Architectural Layout: Details Left · Map Right */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Column: Structured Contact Details & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between min-w-0"
          >
            <dl className="divide-y divide-[#C1C4C8] border-b border-[#C1C4C8]">
              <div className="pb-5">
                <dt className="text-xs tracking-[0.08em] text-[#7B7F85]">Email</dt>
                <dd className="mt-1.5">
                  <a
                    href={STUDIO_CONTACT.emailHref}
                    className="text-[15px] sm:text-base font-medium text-[#2B2E33] hover:text-[#101B3A] hover:underline underline-offset-4 transition-colors break-all"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </dd>
              </div>

              <div className="py-5">
                <dt className="text-xs tracking-[0.08em] text-[#7B7F85]">
                  Téléphone &amp; WhatsApp
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={STUDIO_CONTACT.phoneHref}
                    className="text-[15px] sm:text-base font-medium text-[#2B2E33] tabular-nums hover:text-[#101B3A] transition-colors"
                  >
                    {STUDIO_CONTACT.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div className="py-5">
                <dt className="text-xs tracking-[0.08em] text-[#7B7F85]">Adresse</dt>
                <dd className="mt-1.5 text-[15px] leading-[1.65] text-[#2B2E33]">
                  <span className="block">{STUDIO_CONTACT.addressLine1}</span>
                  <span className="block">{STUDIO_CONTACT.addressLine2}</span>
                </dd>
              </div>

              <div className="py-5 grid grid-cols-3 gap-4">
                <div>
                  <dt className="text-xs tracking-[0.08em] text-[#7B7F85]">Code postal</dt>
                  <dd className="mt-1.5 text-[15px] font-medium text-[#2B2E33] tabular-nums">
                    {STUDIO_CONTACT.postalCode}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs tracking-[0.08em] text-[#7B7F85]">Ville</dt>
                  <dd className="mt-1.5 text-[15px] font-medium text-[#2B2E33]">
                    {STUDIO_CONTACT.city}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs tracking-[0.08em] text-[#7B7F85]">Pays</dt>
                  <dd className="mt-1.5 text-[15px] font-medium text-[#2B2E33]">
                    {STUDIO_CONTACT.country}
                  </dd>
                </div>
              </div>
            </dl>

            {/* Two Prominent Direct Actions */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <a
                href={STUDIO_CONTACT.phoneHref}
                className="min-h-[48px] px-6 py-3.5 bg-[#2B2E33] text-[#F5F6F7] border border-[#2B2E33] text-[13px] tracking-[0.06em] font-semibold hover:bg-[#101B3A] hover:border-[#101B3A] hover:text-[#EFEDDA] transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                <span>Appeler</span>
              </a>

              <a
                href={STUDIO_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-6 py-3.5 bg-transparent text-[#2B2E33] border border-[#2B2E33] text-[13px] tracking-[0.06em] font-semibold hover:bg-[#101B3A] hover:border-[#101B3A] hover:text-[#EFEDDA] transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={1.6} />
                <span>WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Google Map + Discreet Itinéraire Action */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col min-w-0"
          >
            <div className="w-full h-[320px] sm:h-[380px] lg:flex-1 lg:min-h-[430px] bg-[#C1C4C8]/25 border border-[#C1C4C8] overflow-hidden">
              <iframe
                title="Localisation Google Maps — Yassine Mseddi Architecte (QP5J+WJ, Sfax, Tunisie)"
                src={STUDIO_CONTACT.mapsEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full border-0 block"
              />
            </div>

            <div className="pt-3.5 flex items-center justify-between gap-4">
              <span className="text-xs text-[#7B7F85] tracking-[0.04em]">
                QP5J+WJ, Sfax, Tunisie
              </span>

              <a
                href={STUDIO_CONTACT.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[36px] inline-flex items-center gap-1.5 text-xs tracking-[0.06em] font-medium text-[#2B2E33] hover:text-[#101B3A] transition-colors group shrink-0"
              >
                <span>Itinéraire</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[#7B7F85] group-hover:text-[#101B3A] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
