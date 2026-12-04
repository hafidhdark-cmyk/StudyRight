import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { content } from '../content';
import { buildWhatsAppLink } from '../utils/whatsapp';
import Icon from './Icon';
import WhatsAppIcon from './WhatsAppIcon';

export default function Tricycle() {
  const [cargoAngleIndex, setCargoAngleIndex] = useState(0);
  const fleet = content.tricycle?.fleet;
  const cargoAngles = fleet?.cargo?.angles || [];
  const activeCargo = cargoAngles[cargoAngleIndex] || cargoAngles[0];

  return (
    <section id="tricycle" className="scroll-mt-20 md:scroll-mt-24 py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#FFFDF0] via-[#FFF9D6] to-[#FFF4BE] border border-[#FFD92E]/60 rounded-3xl sm:rounded-4xl p-5 sm:p-10 lg:p-14 relative overflow-hidden shadow-premium">
          {/* Decorative background shapes */}
          <div
            className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-[#FFD92E]/30 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="max-w-3xl mb-10 md:mb-12">
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/10 border border-black/15 text-[#2B2B2B] text-xs font-bold uppercase tracking-wider mb-4">
              <Icon name="Truck" className="w-3.5 h-3.5 text-[#2B2B2B]" />
              <span>Asset Financing & Empowerment</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2B2B2B] tracking-tight leading-tight">
              {content.tricycle.headline}
            </h2>

            {/* Subheadline */}
            <p className="mt-4 text-base sm:text-lg text-[#2B2B2B] leading-relaxed font-normal">
              {content.tricycle.subheadline}
            </p>
          </div>

          {/* 4 Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {content.tricycle.benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white/95 rounded-2xl p-6 border border-black/10 shadow-xs hover:shadow-subtle transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FFD92E]/40 text-[#2B2B2B] flex items-center justify-center mb-4">
                  <Icon name={benefit.icon} className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-[#2B2B2B] mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Asymmetric Fleet Showcase: Passenger Video + 5-Angle Cargo Walkaround */}
          {fleet && (
            <div className="mb-12 pt-8 border-t border-black/10 relative">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#C25212]">
                    Available Models
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#2B2B2B] tracking-tight mt-0.5">
                    {fleet.title}
                  </h3>
                </div>
                <p className="text-sm text-gray-700 font-medium">
                  Passenger & Heavy-Duty Cargo Units
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left Column: Passenger Tricycles Video Card */}
                {fleet.passenger && (
                  <div className="lg:col-span-5 bg-white rounded-3xl p-4 sm:p-6 border border-black/10 shadow-sm flex flex-col justify-between gap-5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF9D6] border border-[#FFD92E] text-[#2B2B2B] text-xs font-bold uppercase tracking-wider">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C25212]" />
                        {fleet.passenger.badge}
                      </span>
                      <h4 className="text-lg sm:text-xl font-bold text-[#2B2B2B] mt-3">
                        {fleet.passenger.title}
                      </h4>
                      <p className="text-sm sm:text-base text-gray-700 mt-1.5 leading-relaxed">
                        {fleet.passenger.description}
                      </p>
                    </div>

                    {/* Portrait 9:16 Video Frame */}
                    <div className="relative w-full max-w-[270px] sm:max-w-[290px] mx-auto aspect-[9/16] rounded-2xl bg-[#161616] overflow-hidden ring-1 ring-black/15 shadow-md flex items-center justify-center">
                      <img
                        src={fleet.passenger.posterSrc}
                        alt=""
                        aria-hidden="true"
                        width={fleet.passenger.width}
                        height={fleet.passenger.height}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-40 pointer-events-none select-none"
                      />
                      <video
                        controls
                        preload="none"
                        playsInline
                        poster={fleet.passenger.posterSrc}
                        width={fleet.passenger.width}
                        height={fleet.passenger.height}
                        className="relative z-10 w-full h-full object-contain bg-black block"
                      >
                        <source src={fleet.passenger.videoSrc} type="video/mp4" />
                      </video>
                    </div>

                    <a
                      href={buildWhatsAppLink(content.whatsappNumber, fleet.passenger.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-[#FFD92E] hover:bg-[#f2ca18] text-[#2B2B2B] font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#111827]" />
                      <span>Enquire About Passenger Units</span>
                    </a>
                  </div>
                )}

                {/* Right Column: Cargo & Load Tricycle 5-Angle Interactive Walkaround */}
                {fleet.cargo && activeCargo && (
                  <div className="lg:col-span-7 bg-white rounded-3xl p-4 sm:p-6 border border-black/10 shadow-sm flex flex-col justify-between gap-5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#C25212] text-xs font-bold uppercase tracking-wider">
                        <Icon name="Truck" className="w-3.5 h-3.5" />
                        {fleet.cargo.badge}
                      </span>
                      <h4 className="text-lg sm:text-xl font-bold text-[#2B2B2B] mt-3">
                        {fleet.cargo.title}
                      </h4>
                      <p className="text-sm sm:text-base text-gray-700 mt-1.5 leading-relaxed">
                        {fleet.cargo.description}
                      </p>
                    </div>

                    {/* Studio Showcase Stage (object-contain prevents clipping load cage or wheels across 4:3 & 3:4 angles) */}
                    <div className="space-y-3">
                      <div className="relative w-full aspect-[4/3] rounded-2xl bg-stone-100 border border-black/10 overflow-hidden flex items-center justify-center">
                        <div className="absolute top-3 left-3 z-10 pointer-events-none inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2B2B2B]/85 backdrop-blur-xs text-white text-xs font-semibold">
                          <span>{activeCargo.label}</span>
                          <span className="text-gray-300">•</span>
                          <span className="text-[#FFD92E]">
                            {cargoAngleIndex + 1}/{cargoAngles.length}
                          </span>
                        </div>

                        <img
                          key={activeCargo.src}
                          src={activeCargo.src}
                          alt={activeCargo.alt}
                          width={activeCargo.width}
                          height={activeCargo.height}
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      </div>

                      {/* 5-Angle Thumbnail Selector Strip */}
                      <div
                        className="grid grid-cols-5 gap-2 sm:gap-2.5"
                        role="group"
                        aria-label="Cargo tricycle angles"
                      >
                        {cargoAngles.map((angle, idx) => {
                          const isSelected = idx === cargoAngleIndex;
                          return (
                            <button
                              key={angle.src}
                              type="button"
                              onClick={() => setCargoAngleIndex(idx)}
                              aria-pressed={isSelected}
                              aria-label={`View cargo tricycle ${angle.label}`}
                              className={`group rounded-xl p-1 sm:p-1.5 border text-center transition-all min-h-[48px] flex flex-col items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0C6BA8] ${
                                isSelected
                                  ? 'bg-[#FFF9D6] border-[#2B2B2B] ring-1 ring-[#2B2B2B] shadow-xs'
                                  : 'bg-stone-50 border-gray-200 hover:border-gray-400'
                              }`}
                            >
                              <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-white">
                                <img
                                  src={angle.src}
                                  alt=""
                                  width={angle.width}
                                  height={angle.height}
                                  loading="lazy"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <span
                                className={`text-[10px] sm:text-xs font-bold truncate w-full px-0.5 ${
                                  isSelected ? 'text-[#2B2B2B]' : 'text-gray-600'
                                }`}
                              >
                                {angle.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <a
                      href={buildWhatsAppLink(content.whatsappNumber, fleet.cargo.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-[#2B2B2B] hover:bg-black text-white font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                      <span>Enquire About Cargo Units</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Call to action bar */}
          <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 border-t border-black/10">
            <div className="flex items-start sm:items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-[#C25212] animate-ping shrink-0 mt-1 sm:mt-0" aria-hidden="true" />
              <p className="text-sm font-semibold text-[#2B2B2B]">
                Units available for verified operators in Nigeria. Flexible daily or weekly plans.
              </p>
            </div>

            <a
              href={buildWhatsAppLink(content.whatsappNumber, content.tricycle.whatsappPrompt)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ask About Tricycle Plans on WhatsApp"
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] gap-2.5 px-7 py-3.5 rounded-xl bg-[#2B2B2B] hover:bg-black text-white font-bold text-sm shadow-md transition-all active:scale-95 shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>Ask About Tricycle Plans</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
