import { useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Mail,
  SlidersHorizontal,
  ExternalLink,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { CATEGORIES } from '../data/catalogue';
import {
  formatFullAddress,
  hasConfiguredEmail,
  hasConfiguredHours,
  type BusinessConfig,
} from '../config/businessConfig';
import { validateEnquiryForm } from '../utils/catalogueLogic';
import {
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsUrl,
  buildWhatsAppGeneralUrl,
} from '../utils/whatsapp';

interface ContactPageProps {
  config: BusinessConfig;
  onOpenSettings: () => void;
}

export function ContactPage({ config, onOpenSettings }: ContactPageProps) {
  const [customerName, setCustomerName] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState("Men's Collection");
  const [customNote, setCustomNote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedPreview, setSubmittedPreview] = useState<string>('');
  const [popupWarning, setPopupWarning] = useState(false);

  const fullAddress = formatFullAddress(config);
  const mapsUrl = buildGoogleMapsUrl(config.mapQuery || fullAddress);
  const mapsEmbedUrl = buildGoogleMapsEmbedUrl(config.mapQuery || fullAddress);
  const showEmail = hasConfiguredEmail(config.email);
  const showHours = hasConfiguredHours(config);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setPopupWarning(false);
    setSubmittedUrl(null);

    const validationError = validateEnquiryForm({
      customerName,
      department: selectedDepartment,
      message: customNote,
    });
    if (validationError) {
      setFormError(validationError);
      return;
    }

    const composedMessage = `Hello, my name is ${customerName.trim()}. I am enquiring about ${selectedDepartment} at ${config.businessName}: ${customNote.trim()}`;
    const targetUrl = buildWhatsAppGeneralUrl(
      config.whatsappNumber,
      config.businessName,
      composedMessage
    );

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedUrl(targetUrl);
      setSubmittedPreview(composedMessage);
      try {
        const opened = window.open(targetUrl, '_blank', 'noopener,noreferrer');
        if (!opened) {
          setPopupWarning(true);
        }
      } catch {
        setPopupWarning(true);
      }
    }, 350);
  };

  return (
    <div className="bg-[#FAF8F5]">
      <section className="border-b border-[#DFD6C7] bg-[#F2EDE4]/55">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#7D5D26] font-semibold">
                Showroom Support &amp; Directions
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#1B1917]">
                Contact Us
              </h1>
              <p className="mt-3 text-base text-[#5A544E] max-w-2xl">
                Reach {config.businessName} by phone, WhatsApp, or visit our showroom in person.
                Showroom details can be updated anytime without editing website code.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold bg-[#1B1917] text-[#FAF8F5] rounded-md hover:bg-[#322E2A] transition-colors cursor-pointer self-start md:self-auto shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#D4AF6A]" aria-hidden="true" />
              <span>Adjust Contact, WhatsApp &amp; Address</span>
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Showroom Details Card */}
            <div className="lg:col-span-6 bg-white border border-[#DFD6C7] rounded-lg p-6 sm:p-8 space-y-6">
              <h2 className="font-display text-2xl font-semibold text-[#1B1917]">
                Showroom Information
              </h2>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#7D5D26] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#5A544E] font-medium">
                      Contact Number
                    </p>
                    <a
                      href={`tel:${config.phoneHref}`}
                      className="mt-1 block text-base font-semibold text-[#1B1917] hover:text-[#7D5D26] tabular-nums"
                    >
                      {config.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="w-5 h-5 text-[#7D5D26] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#5A544E] font-medium">
                      WhatsApp Number
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#1B1917] tabular-nums">
                      +{config.whatsappNumber}
                    </p>
                  </div>
                </div>

                {showEmail && (
                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#7D5D26] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#5A544E] font-medium">
                        Email
                      </p>
                      <a
                        href={`mailto:${config.email}`}
                        className="mt-1 block text-sm font-medium text-[#1B1917] hover:text-[#7D5D26] break-all"
                      >
                        {config.email}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#7D5D26] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#5A544E] font-medium">
                      Showroom Address
                    </p>
                    <p className="mt-1 text-sm text-[#1B1917] leading-relaxed">{fullAddress}</p>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#7D5D26] hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#7D5D26] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#5A544E] font-medium">
                      Business Hours
                    </p>
                    {showHours ? (
                      <>
                        {config.businessHours.weekdays && (
                          <p className="mt-1 text-sm text-[#1B1917]">
                            {config.businessHours.weekdays}
                          </p>
                        )}
                        {config.businessHours.sunday && (
                          <p className="mt-0.5 text-sm text-[#5A544E]">
                            {config.businessHours.sunday}
                          </p>
                        )}
                      </>
                    ) : (
                      <p className="mt-1 text-sm text-[#5A544E]">
                        Opening hours not yet listed — call or enquire on WhatsApp, or set
                        hours via <strong>Adjust Contact, WhatsApp &amp; Address</strong>.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Validated WhatsApp Enquiry Form with Loading & Error States */}
            <form
              onSubmit={handleEnquirySubmit}
              noValidate
              className="lg:col-span-6 bg-white border border-[#DFD6C7] rounded-lg p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#1B1917]">
                  Send a WhatsApp Enquiry
                </h2>
                <p className="mt-2 text-sm text-[#5A544E]">
                  Enter your name, choose a department, and describe what you are looking for
                  to prepare a direct WhatsApp message to +{config.whatsappNumber}.
                </p>

                {formError && (
                  <div
                    role="alert"
                    className="mt-4 p-3.5 rounded-md bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                )}

                {submittedUrl && (
                  <div
                    role="status"
                    className="mt-4 p-4 rounded-md bg-[#F2EDE4] border border-[#DFD6C7] space-y-2 text-xs text-[#1B1917]"
                  >
                    <div className="flex items-start gap-2 font-semibold">
                      <CheckCircle2
                        className="w-4 h-4 text-[#7D5D26] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        {popupWarning
                          ? 'Your enquiry is ready! Your browser blocked the automatic tab — click below to open WhatsApp.'
                          : 'WhatsApp enquiry prepared for your showroom desk.'}
                      </span>
                    </div>
                    <p className="text-[#5A544E] italic">“{submittedPreview}”</p>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#7D5D26] hover:underline"
                    >
                      <span>Open WhatsApp Enquiry Link</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <div className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#1B1917] mb-1.5"
                    >
                      Your Name <span className="text-[#7D5D26]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Enter your name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-dept"
                      className="block text-xs font-semibold text-[#1B1917] mb-1.5"
                    >
                      Department of Interest
                    </label>
                    <select
                      id="contact-dept"
                      value={selectedDepartment}
                      onChange={(e) => setSelectedDepartment(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.title}>
                          {cat.title}
                        </option>
                      ))}
                      <option value="General Showroom Enquiry">General Showroom Enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-note"
                      className="block text-xs font-semibold text-[#1B1917] mb-1.5"
                    >
                      Your Enquiry <span className="text-[#7D5D26]">*</span>
                    </label>
                    <textarea
                      id="contact-note"
                      rows={3}
                      required
                      value={customNote}
                      onChange={(e) => {
                        setCustomNote(e.target.value);
                        if (formError) setFormError(null);
                      }}
                      placeholder="Ask about specific brands, sizes, furniture dimensions, electronics model numbers, or availability..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#EFECE6]">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#1B1917] text-[#FAF8F5] rounded-md hover:bg-[#322E2A] disabled:opacity-70 transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#D4AF6A]" aria-hidden="true" />
                      <span>Preparing WhatsApp Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-4 h-4 text-[#D4AF6A]" aria-hidden="true" />
                      <span>Send Enquiry on WhatsApp</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Embedded Map */}
          <div className="bg-[#F2EDE4] border border-[#DFD6C7] rounded-lg overflow-hidden">
            <iframe
              title={`${config.businessName} Google Map`}
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[360px] border-0"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
