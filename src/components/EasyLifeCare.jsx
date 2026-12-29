import React from 'react';
import { motion } from 'framer-motion';
import { content } from '../content';
import { buildWhatsAppLink } from '../utils/whatsapp';
import Icon from './Icon';
import WhatsAppIcon from './WhatsAppIcon';

export default function EasyLifeCare() {
  const care = content.easyLifeCare;
  if (!care) return null;

  const hasTestimonials = Array.isArray(care.testimonials) && care.testimonials.length > 0;

  return (
    <section
      id="easy-life-care"
      className="scroll-mt-20 md:scroll-mt-24 py-16 md:py-24 bg-gradient-to-b from-[#F2FAF9] via-[#F8FCFB] to-white border-y border-teal-100/80 relative overflow-hidden"
    >
      {/* Subtle calming ambient accents */}
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#0F766E]/6 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#1E9BE0]/5 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Top Editorial Split: Story & Caregiver Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-14 md:mb-16">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-[#0F766E] text-xs font-bold uppercase tracking-wider">
              <Icon name="HeartHandshake" className="w-3.5 h-3.5 text-[#0F766E]" />
              <span>{care.eyebrow}</span>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2B2B2B] tracking-tight leading-tight">
                {care.title}
              </h2>
              <p className="mt-2 text-lg sm:text-xl font-bold text-[#0F766E]">
                {care.headline}
              </p>
            </div>

            <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-normal">
              {care.subtitle}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={buildWhatsAppLink(content.whatsappNumber, care.whatsappPrompt)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Enquire about Easy Life Care on WhatsApp"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] gap-2.5 px-7 py-3.5 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white font-bold text-sm sm:text-base shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>Enquire About Easy Life Care</span>
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-teal-50/60 text-[#2B2B2B] font-bold text-sm sm:text-base border border-teal-900/15 shadow-xs transition-all active:scale-[0.98]"
              >
                <span>Request a Consultation</span>
                <Icon name="ArrowRight" className="w-4 h-4 text-[#0F766E]" />
              </a>
            </div>

            {care.email && (
              <div className="pt-1">
                <a
                  href={`mailto:${care.email}`}
                  className="inline-flex items-center gap-2 min-h-[44px] text-sm sm:text-base font-semibold text-[#0F766E] hover:text-[#115E59] hover:underline"
                >
                  <Icon name="Mail" className="w-4 h-4 shrink-0" />
                  <span>Email Easy Life Care: {care.email}</span>
                </a>
              </div>
            )}
          </div>

          {/* Right Framed Editorial Photo */}
          {care.image && (
            <div className="lg:col-span-6">
              <figure className="bg-white rounded-3xl p-2.5 sm:p-3.5 border border-teal-900/10 shadow-premium flex flex-col">
                <div className="w-full aspect-[4/3] rounded-2xl bg-stone-100 overflow-hidden ring-1 ring-black/5">
                  <img
                    src={care.image.src}
                    alt={care.image.alt}
                    width={care.image.width}
                    height={care.image.height}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                {care.image.caption && (
                  <figcaption className="pt-3.5 pb-1.5 px-2.5 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200/80 text-[#0F766E] flex items-center justify-center shrink-0">
                      <Icon name="HeartHandshake" className="w-4 h-4" />
                    </div>
                    <span className="text-sm sm:text-base font-medium text-[#2B2B2B] leading-snug">
                      {care.image.caption}
                    </span>
                  </figcaption>
                )}
              </figure>
            </div>
          )}
        </div>

        {/* 4 Care Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14 md:mb-16">
          {care.highlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white rounded-2xl p-6 border border-teal-900/10 shadow-xs hover:shadow-subtle transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 text-[#0F766E] flex items-center justify-center mb-4">
                <Icon name={item.icon} className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#2B2B2B] mb-2">
                {item.title}
              </h3>
              <p className="text-base text-gray-600 leading-relaxed font-normal">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Easy Life Care Testimonials */}
        {hasTestimonials && (
          <div className="pt-10 border-t border-teal-900/10">
            <div className="max-w-2xl mx-auto text-center mb-8 md:mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E]">
                Client Appreciation
              </span>
              <h3 className="mt-1.5 text-xl sm:text-2xl md:text-3xl font-extrabold text-[#2B2B2B] tracking-tight">
                {care.testimonialsTitle}
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {care.testimonials.map((t, idx) => (
                <blockquote
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-teal-900/10 shadow-xs flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 border border-teal-100 text-[#0F766E] flex items-center justify-center">
                      <Icon name="Quote" className="w-5 h-5" />
                    </div>
                    <p className="text-base text-[#2B2B2B] leading-relaxed font-normal">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <footer className="pt-4 border-t border-gray-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#0F766E] text-white font-bold text-sm flex items-center justify-center shrink-0">
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm sm:text-base font-bold text-[#2B2B2B]">
                        {t.author}
                      </div>
                      <div className="text-xs sm:text-sm text-gray-600 font-medium">
                        {t.role}
                      </div>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
