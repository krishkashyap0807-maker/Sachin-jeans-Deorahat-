import { Phone, MessageCircle, MapPin, Clock, Mail, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES } from '../data/catalogue';
import { BRAND_LOGO_URL } from '../data/media';
import {
  formatFullAddress,
  hasConfiguredEmail,
  hasConfiguredHours,
  type BusinessConfig,
} from '../config/businessConfig';
import type { PageRoute } from '../utils/catalogueLogic';
import { buildGoogleMapsUrl, buildWhatsAppGeneralUrl } from '../utils/whatsapp';
import { toAppHref } from '../utils/navigation';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  config: BusinessConfig;
  onOpenSettings: () => void;
}

export function Footer({ onNavigate, config, onOpenSettings }: FooterProps) {
  const fullAddress = formatFullAddress(config);
  const whatsappUrl = buildWhatsAppGeneralUrl(config.whatsappNumber, config.businessName);
  const mapsUrl = buildGoogleMapsUrl(config.mapQuery || fullAddress);
  const showEmail = hasConfiguredEmail(config.email);
  const showHours = hasConfiguredHours(config);

  const handleNav = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#1B1917] text-[#FAF8F5] border-t border-[#322E2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_LOGO_URL}
                alt={`${config.businessName} Logo`}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover border border-[#D4AF6A]/60 shrink-0"
              />
              <div>
                <p className="font-display text-lg font-semibold text-[#FAF8F5]">
                  {config.businessName}
                </p>
                <p className="text-xs text-[#D4AF6A] tracking-wide">
                  {config.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#CFC8BE] leading-relaxed">
              A multi-category retail showroom bringing together established brands across
              men’s and women’s fashion, watches, fragrances, accessories, furniture, and
              electronics under one roof.
            </p>
          </div>

          {/* All 7 Collection Pages */}
          <div>
            <h2 className="font-display text-base font-semibold text-[#FAF8F5] mb-4">
              Shop Categories
            </h2>
            <ul className="space-y-2.5 text-sm text-[#CFC8BE]">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href={toAppHref(category.route)}
                    onClick={(e) => handleNav(e, category.route)}
                    className="hover:text-[#D4AF6A] transition-colors"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom Links */}
          <div>
            <h2 className="font-display text-base font-semibold text-[#FAF8F5] mb-4">
              Showroom
            </h2>
            <ul className="space-y-2.5 text-sm text-[#CFC8BE]">
              <li>
                <a
                  href={toAppHref('/')}
                  onClick={(e) => handleNav(e, '/')}
                  className="hover:text-[#D4AF6A] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href={toAppHref('/about')}
                  onClick={(e) => handleNav(e, '/about')}
                  className="hover:text-[#D4AF6A] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href={toAppHref('/contact')}
                  onClick={(e) => handleNav(e, '/contact')}
                  className="hover:text-[#D4AF6A] transition-colors"
                >
                  Contact &amp; Directions
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF6A] transition-colors inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#D4AF6A]" aria-hidden="true" />
                  <span>Direct WhatsApp Desk</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Adjustable Store Details */}
          <div className="space-y-4">
            <h2 className="font-display text-base font-semibold text-[#FAF8F5] mb-4">
              Visit &amp; Contact
            </h2>
            <div className="space-y-3 text-sm text-[#CFC8BE]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p>{fullAddress}</p>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#D4AF6A] hover:underline mt-1 inline-block"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF6A] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${config.phoneHref}`}
                  className="hover:text-[#D4AF6A] transition-colors tabular-nums"
                >
                  {config.phoneDisplay}
                </a>
              </div>

              {showEmail && (
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#D4AF6A] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${config.email}`}
                    className="hover:text-[#D4AF6A] transition-colors break-all"
                  >
                    {config.email}
                  </a>
                </div>
              )}

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-xs space-y-1 text-[#CFC8BE]">
                  {showHours ? (
                    <>
                      {config.businessHours.weekdays && <p>{config.businessHours.weekdays}</p>}
                      {config.businessHours.sunday && <p>{config.businessHours.sunday}</p>}
                    </>
                  ) : (
                    <p>Showroom timings available on phone or WhatsApp</p>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-[#49433E] text-[#FAF8F5] rounded-md hover:border-[#D4AF6A] hover:text-[#D4AF6A] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Store Contact Settings</span>
            </button>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#322E2A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A79E92]">
          <p>
            © {new Date().getFullYear()} {config.businessName}. Multi-Category Retail Showroom.
          </p>
          <p>
            All brand names and product models displayed belong to their respective manufacturers.
          </p>
        </div>
      </div>
    </footer>
  );
}
