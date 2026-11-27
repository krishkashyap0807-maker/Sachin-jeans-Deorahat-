import { useState, useEffect } from 'react';
import { X, RotateCcw, Check, Download, Loader2 } from 'lucide-react';
import {
  DEFAULT_BUSINESS_CONFIG,
  toEditableBusinessFields,
  type BusinessConfig,
  type EditableBusinessFields,
} from '../config/businessConfig';
import { validateStoreSettings } from '../utils/catalogueLogic';

interface StoreSettingsModalProps {
  isOpen: boolean;
  config: BusinessConfig;
  onSave: (fields: EditableBusinessFields) => void;
  onReset: () => void;
  onClose: () => void;
}

export function StoreSettingsModal({
  isOpen,
  config,
  onSave,
  onReset,
  onClose,
}: StoreSettingsModalProps) {
  const [businessName, setBusinessName] = useState(config.businessName);
  const [tagline, setTagline] = useState(config.tagline);
  const [phoneDisplay, setPhoneDisplay] = useState(config.phoneDisplay);
  const [whatsappNumber, setWhatsappNumber] = useState(config.whatsappNumber);
  const [addressLine1, setAddressLine1] = useState(config.addressLine1);
  const [addressLine2, setAddressLine2] = useState(config.addressLine2);
  const [cityStatePostal, setCityStatePostal] = useState(config.cityStatePostal);
  const [mapQuery, setMapQuery] = useState(config.mapQuery);
  const [email, setEmail] = useState(config.email);
  const [weekdaysHours, setWeekdaysHours] = useState(config.businessHours.weekdays);
  const [sundayHours, setSundayHours] = useState(config.businessHours.sunday);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setBusinessName(config.businessName);
      setTagline(config.tagline);
      setPhoneDisplay(config.phoneDisplay);
      setWhatsappNumber(config.whatsappNumber);
      setAddressLine1(config.addressLine1);
      setAddressLine2(config.addressLine2);
      setCityStatePostal(config.cityStatePostal);
      setMapQuery(config.mapQuery);
      setEmail(config.email);
      setWeekdaysHours(config.businessHours.weekdays);
      setSundayHours(config.businessHours.sunday);
      setError('');
      setIsSaving(false);
    }
  }, [isOpen, config]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const buildFieldsPayload = (): EditableBusinessFields => ({
    businessName: businessName.trim(),
    tagline: tagline.trim(),
    phoneDisplay: phoneDisplay.trim(),
    whatsappNumber: whatsappNumber.replace(/\D/g, ''),
    email: email.trim(),
    addressLine1: addressLine1.trim(),
    addressLine2: addressLine2.trim(),
    cityStatePostal: cityStatePostal.trim(),
    mapQuery:
      mapQuery.trim() ||
      [addressLine1.trim(), cityStatePostal.trim()].filter(Boolean).join(', '),
    weekdaysHours: weekdaysHours.trim(),
    sundayHours: sundayHours.trim(),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateStoreSettings({
      businessName,
      phoneDisplay,
      whatsappNumber,
      email,
      addressLine1,
    });
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    setIsSaving(true);
    window.setTimeout(() => {
      onSave(buildFieldsPayload());
      setIsSaving(false);
      onClose();
    }, 220);
  };

  const handleReset = () => {
    onReset();
    const defaults = toEditableBusinessFields(DEFAULT_BUSINESS_CONFIG);
    setBusinessName(defaults.businessName);
    setTagline(defaults.tagline);
    setPhoneDisplay(defaults.phoneDisplay);
    setWhatsappNumber(defaults.whatsappNumber);
    setAddressLine1(defaults.addressLine1);
    setAddressLine2(defaults.addressLine2);
    setCityStatePostal(defaults.cityStatePostal);
    setMapQuery(defaults.mapQuery);
    setEmail(defaults.email);
    setWeekdaysHours(defaults.weekdaysHours);
    setSundayHours(defaults.sundayHours);
    setError('');
  };

  const handleDownloadJson = () => {
    const validationError = validateStoreSettings({
      businessName,
      phoneDisplay,
      whatsappNumber,
      email,
      addressLine1,
    });
    if (validationError) {
      setError(validationError);
      return;
    }
    const payload = buildFieldsPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'business-config.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="store-settings-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B1917]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAF8F5] border border-[#DFD6C7] rounded-xl shadow-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DFD6C7]">
          <div>
            <h2
              id="store-settings-title"
              className="font-display text-2xl font-semibold text-[#1B1917]"
            >
              Adjust Contact, WhatsApp &amp; Business Details
            </h2>
            <p className="mt-1 text-sm text-[#5A544E]">
              Edit showroom information without changing website code. Save for immediate live
              updates or export <code className="text-[#1B1917]">business-config.json</code>{' '}
              to publish permanently on your host.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close store settings"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DFD6C7] text-[#1B1917] hover:bg-[#F2EDE4] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          {error && (
            <div
              role="alert"
              className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-800"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="cfg-name"
                className="block text-xs font-semibold text-[#1B1917] mb-1.5"
              >
                Business Name
              </label>
              <input
                id="cfg-name"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-tagline"
                className="block text-xs font-semibold text-[#1B1917] mb-1.5"
              >
                Showroom Tagline
              </label>
              <input
                id="cfg-tagline"
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="cfg-phone"
                className="block text-xs font-semibold text-[#1B1917] mb-1.5"
              >
                Contact Phone Number
              </label>
              <input
                id="cfg-phone"
                type="text"
                value={phoneDisplay}
                onChange={(e) => setPhoneDisplay(e.target.value)}
                placeholder="+91 62680 57508"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-whatsapp"
                className="block text-xs font-semibold text-[#1B1917] mb-1.5"
              >
                WhatsApp Number (digits with country code)
              </label>
              <input
                id="cfg-whatsapp"
                type="text"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="916268057508"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="cfg-addr1"
              className="block text-xs font-semibold text-[#1B1917] mb-1.5"
            >
              Showroom Address Line 1
            </label>
            <input
              id="cfg-addr1"
              type="text"
              value={addressLine1}
              onChange={(e) => setAddressLine1(e.target.value)}
              placeholder="Gol Bazar, Devarhat"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="cfg-addr2"
                className="block text-xs font-semibold text-[#1B1917] mb-1.5"
              >
                Landmark / Regional Address (Optional)
              </label>
              <input
                id="cfg-addr2"
                type="text"
                value={addressLine2}
                onChange={(e) => setAddressLine2(e.target.value)}
                placeholder="गोल बाजार, देवरहट"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-city"
                className="block text-xs font-semibold text-[#1B1917] mb-1.5"
              >
                District, State &amp; PIN Code (Optional)
              </label>
              <input
                id="cfg-city"
                type="text"
                value={cityStatePostal}
                onChange={(e) => setCityStatePostal(e.target.value)}
                placeholder="District, State - PIN"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="cfg-email"
                className="block text-xs font-semibold text-[#1B1917] mb-1.5"
              >
                Business Email (Leave empty to hide)
              </label>
              <input
                id="cfg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Leave blank until official email is ready"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-map"
                className="block text-xs font-semibold text-[#1B1917] mb-1.5"
              >
                Google Maps Search Query
              </label>
              <input
                id="cfg-map"
                type="text"
                value={mapQuery}
                onChange={(e) => setMapQuery(e.target.value)}
                placeholder="Gol Bazar, Devarhat"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="cfg-hours1"
                className="block text-xs font-semibold text-[#1B1917] mb-1.5"
              >
                Weekday Opening Hours (Optional)
              </label>
              <input
                id="cfg-hours1"
                type="text"
                value={weekdaysHours}
                onChange={(e) => setWeekdaysHours(e.target.value)}
                placeholder="e.g. Mon – Sat: 10:00 AM – 9:00 PM"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-hours2"
                className="block text-xs font-semibold text-[#1B1917] mb-1.5"
              >
                Sunday Opening Hours (Optional)
              </label>
              <input
                id="cfg-hours2"
                type="text"
                value={sundayHours}
                onChange={(e) => setSundayHours(e.target.value)}
                placeholder="e.g. Sunday: 11:00 AM – 8:00 PM"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#DFD6C7] flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-xs font-medium border border-[#DFD6C7] text-[#5A544E] rounded-md hover:bg-[#F2EDE4] hover:text-[#1B1917] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Defaults</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-xs font-medium border border-[#DFD6C7] bg-white text-[#1B1917] rounded-md hover:bg-[#F2EDE4] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#7D5D26]" aria-hidden="true" />
                <span>Download JSON</span>
              </button>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-medium text-[#5A544E] hover:text-[#1B1917] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#1B1917] text-[#FAF8F5] rounded-md hover:bg-[#322E2A] disabled:opacity-70 transition-colors cursor-pointer whitespace-nowrap"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[#D4AF6A]" aria-hidden="true" />
                    <span>Saving Details...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#D4AF6A]" aria-hidden="true" />
                    <span>Save Showroom Details</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
