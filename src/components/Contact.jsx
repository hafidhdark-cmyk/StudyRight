import React, { useState } from 'react';
import { content } from '../content';
import { buildWhatsAppLink } from '../utils/whatsapp';
import Icon from './Icon';
import WhatsAppIcon from './WhatsAppIcon';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Study Abroad & Travel Advisory',
    message: '',
  });

  const serviceOptions = [
    'Study Abroad & Travel Advisory',
    'Hajj & Umrah',
    'Travel Planning',
    'Business Consulting',
    'Tricycle Installment',
    'Easy Life Care',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const formattedMessage = [
      `*New Website Enquiry - ${content.businessName}*`,
      `• *Name:* ${formData.name || 'Not specified'}`,
      `• *Phone:* ${formData.phone || 'Not specified'}`,
      `• *Service Needed:* ${formData.service}`,
      formData.message ? `• *Message:* ${formData.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = buildWhatsAppLink(content.whatsappNumber, formattedMessage);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const hasAddress = content.address && typeof content.address === 'string' && content.address.trim() !== '';
  const activeSocials = Object.entries(content.socials || {}).filter(
    ([_, url]) => url && typeof url === 'string' && url.trim() !== ''
  );
  const hasLicences = Array.isArray(content.licences) && content.licences.length > 0;

  return (
    <section id="contact" className="scroll-mt-20 py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#C25212]">
            Direct Consultation
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#2B2B2B] tracking-tight">
            Get in Touch With Our Team
          </h2>
          <p className="mt-3 text-base text-gray-600">
            Have questions about admissions, pilgrimage schedules, corporate registration, tricycle plans, or Easy Life Care? We are ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FAF9F5] rounded-3xl p-5 sm:p-8 border border-stone-200 shadow-xs">
              <h3 className="text-xl font-bold text-[#2B2B2B] mb-6">
                Contact Information
              </h3>

              {/* Tap to Call Phones */}
              <div className="space-y-3 mb-6">
                <div className="text-xs font-bold uppercase tracking-wider text-gray-600">
                  Call Our Helpdesks (Tap to dial)
                </div>
                {content.phones.map((phone, idx) => {
                  const isWhatsApp = phone === '07068474849';
                  return (
                    <a
                      key={idx}
                      href={`tel:${phone}`}
                      className="flex items-center justify-between gap-3 text-sm sm:text-base font-bold text-[#2B2B2B] hover:text-[#0C6BA8] transition-colors group p-2 rounded-xl hover:bg-white"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#0C6BA8] group-hover:bg-[#0C6BA8] group-hover:text-white transition-colors shrink-0">
                          {isWhatsApp ? (
                            <WhatsAppIcon className="w-5 h-5 text-[#25D366] group-hover:text-white" />
                          ) : (
                            <Icon name="Phone" className="w-5 h-5" />
                          )}
                        </div>
                        <span className="truncate">{phone}</span>
                      </div>
                      {isWhatsApp && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                          <WhatsAppIcon className="w-3 h-3 text-[#25D366]" />
                          <span>WhatsApp</span>
                        </span>
                      )}
                    </a>
                  );
                })}
              </div>

              {/* Email Addresses */}
              <div className="pt-4 border-t border-stone-200">
                <div className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                  Official Emails
                </div>
                <div className="space-y-1.5">
                  {(content.emails && content.emails.length > 0
                    ? content.emails
                    : [{ label: content.businessName, address: content.email }]
                  ).map((item, idx) => {
                    const isCare = item.address.toLowerCase().startsWith('care@');
                    return (
                      <a
                        key={idx}
                        href={`mailto:${item.address}`}
                        className="flex items-center justify-between gap-3 text-sm sm:text-base font-bold text-[#2B2B2B] hover:text-[#C25212] transition-colors group p-2 rounded-xl hover:bg-white min-h-[48px]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center transition-colors shrink-0 ${
                              isCare
                                ? 'text-[#0F766E] group-hover:bg-[#0F766E] group-hover:text-white'
                                : 'text-[#C25212] group-hover:bg-[#C25212] group-hover:text-white'
                            }`}
                          >
                            <Icon name="Mail" className="w-5 h-5" />
                          </div>
                          <span className="break-all">{item.address}</span>
                        </div>
                        <span
                          className={`inline-flex items-center text-[11px] font-bold px-2.5 py-0.5 rounded-full border shrink-0 ${
                            isCare
                              ? 'bg-teal-50 text-[#0F766E] border-teal-200'
                              : 'bg-orange-50 text-[#C25212] border-orange-200'
                          }`}
                        >
                          {item.label}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* WhatsApp Quick Chat */}
              <div className="pt-4 border-t border-stone-200">
                <div className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                  Instant Messaging
                </div>
                <a
                  href={buildWhatsAppLink(
                    content.whatsappNumber,
                    `Hello ${content.businessName}, I would like to make an enquiry.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp Directly"
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-[#111827] font-bold text-sm shadow-xs transition-all active:scale-98"
                >
                  <WhatsAppIcon className="w-5 h-5 text-[#111827]" />
                  <span>Chat on WhatsApp Directly</span>
                </a>
              </div>

              {/* Address (Render ONLY if filled) */}
              {hasAddress && (
                <div className="pt-4 border-t border-stone-200">
                  <div className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                    Physical Office
                  </div>
                  <div className="flex items-start gap-3 p-2 text-sm text-gray-700">
                    <Icon name="MapPin" className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <span className="block leading-relaxed">{content.address}</span>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(content.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[44px] py-1 text-sm font-bold text-[#0C6BA8] hover:text-[#095281] hover:underline"
                      >
                        <span>Get Directions</span>
                        <Icon name="ExternalLink" className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Licences & Accreditations (Render ONLY if filled) */}
              {hasLicences && (
                <div className="pt-4 border-t border-stone-200">
                  <div className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                    Corporate Registration
                  </div>
                  <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-gray-200/90 text-sm font-semibold text-[#2B2B2B]">
                    <Icon name="CheckCircle2" className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="break-words">
                      {content.legalName} | {content.licences[0]?.number || "RC 9315987"}
                    </span>
                  </div>
                </div>
              )}

              {/* Social Links (Render ONLY if filled) */}
              {activeSocials.length > 0 && (
                <div className="pt-4 border-t border-stone-200">
                  <div className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-2">
                    Connect on Social Media
                  </div>
                  <div className="flex items-center gap-3">
                    {activeSocials.map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-bold capitalize text-[#2B2B2B] hover:text-[#0C6BA8]"
                      >
                        {platform}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Pre-fill Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-5 sm:p-9 border border-gray-200 shadow-premium">
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#2B2B2B]">
                  Send an Enquiry
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  Fill in your requirements below. Submitting will open WhatsApp with your details pre-formatted for rapid response.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Full Name */}
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="e.g. Ibrahim Adeyemi"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0C6BA8] focus:ring-2 focus:ring-[#0C6BA8]/20 text-base font-medium text-[#2B2B2B] placeholder-gray-400 outline-none transition-all"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    placeholder="e.g. 08012345678"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0C6BA8] focus:ring-2 focus:ring-[#0C6BA8]/20 text-base font-medium text-[#2B2B2B] placeholder-gray-400 outline-none transition-all"
                  />
                </div>

                {/* Service Dropdown */}
                <div>
                  <label htmlFor="service" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Select Service *
                  </label>
                  <div className="relative">
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0C6BA8] focus:ring-2 focus:ring-[#0C6BA8]/20 text-base font-medium text-[#2B2B2B] bg-white outline-none appearance-none transition-all pr-10 cursor-pointer"
                    >
                      {serviceOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                      <Icon name="ChevronRight" className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Your Message / Specific Question
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about the school, country of interest, pilgrimage season, business entity, tricycle inquiry, or care needs..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0C6BA8] focus:ring-2 focus:ring-[#0C6BA8]/20 text-base font-medium text-[#2B2B2B] placeholder-gray-400 outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit button with WhatsApp glyph */}
                <button
                  type="submit"
                  aria-label="Send enquiry via WhatsApp"
                  className="w-full min-h-[48px] py-3.5 px-6 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-[#111827] font-bold text-base shadow-sm hover:shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <WhatsAppIcon className="w-5 h-5 text-[#111827]" />
                  <span>Send via WhatsApp</span>
                </button>
                <p className="text-center text-xs text-gray-500">
                  Instant response • We reply within standard business hours
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
