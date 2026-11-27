import { ArrowRight, MapPin, Phone, MessageCircle, Clock, Mail, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, SAMPLE_PRODUCTS } from '../data/catalogue';
import { SHOWROOM_MEDIA } from '../data/media';
import {
  formatFullAddress,
  hasConfiguredEmail,
  hasConfiguredHours,
  type BusinessConfig,
} from '../config/businessConfig';
import {
  getFeaturedProducts,
  type PageRoute,
  type ProductItem,
} from '../utils/catalogueLogic';
import {
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsUrl,
  buildWhatsAppGeneralUrl,
} from '../utils/whatsapp';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ProductCard } from '../components/ProductCard';
import { toAppHref } from '../utils/navigation';

interface HomePageProps {
  config: BusinessConfig;
  onNavigate: (route: PageRoute) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenSettings: () => void;
}

const VERIFIABLE_REASONS = [
  {
    number: '01',
    title: 'Multiple Brands Under One Roof',
    description:
      'Compare styles, fits, finishes, and models from different established brands and manufacturers in a single showroom visit.',
  },
  {
    number: '02',
    title: 'Apparel, Home & Electronics Together',
    description:
      'Shop across men’s and women’s clothing, watches, perfumes, accessories, furniture, and home electronics without visiting separate stores.',
  },
  {
    number: '03',
    title: 'In-Person Inspection & Guidance',
    description:
      'Examine fabric weights, furniture upholstery, watch dials, and appliance specifications firsthand with assistance from our showroom team.',
  },
  {
    number: '04',
    title: 'Direct WhatsApp Product Enquiry',
    description:
      'Check current showroom availability and pricing for any item on WhatsApp before you plan your visit.',
  },
];

export function HomePage({
  config,
  onNavigate,
  onSelectProduct,
  onOpenSettings,
}: HomePageProps) {
  const featuredProducts = getFeaturedProducts(SAMPLE_PRODUCTS, 6);
  const fullAddress = formatFullAddress(config);
  const mapsUrl = buildGoogleMapsUrl(config.mapQuery || fullAddress);
  const mapsEmbedUrl = buildGoogleMapsEmbedUrl(config.mapQuery || fullAddress);
  const whatsappUrl = buildWhatsAppGeneralUrl(config.whatsappNumber, config.businessName);
  const showEmail = hasConfiguredEmail(config.email);
  const showHours = hasConfiguredHours(config);

  const scrollToCategories = () => {
    const el = document.getElementById('shop-by-category');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="border-b border-[#DFD6C7] bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="mb-4 text-xs tracking-widest uppercase text-[#7D5D26] font-semibold">
                {config.businessName} · Retail Showroom
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] font-semibold leading-[1.1] tracking-tight text-[#1B1917] text-balance">
                Style, Comfort &amp; Everything You Need.
              </h1>

              <p className="mt-5 text-base text-[#5A544E] leading-relaxed max-w-xl">
                {config.businessName} is a multi-category retail showroom bringing
                together curated collections from established apparel, timepiece, fragrance,
                furniture, and electronics brands — all thoughtfully displayed in one place.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToCategories}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#1B1917] text-[#FAF8F5] rounded-md hover:bg-[#322E2A] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68142]"
                >
                  <span>Explore Collections</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF6A]" aria-hidden="true" />
                </button>

                <a
                  href={toAppHref('/contact')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-[#DFD6C7] bg-white text-[#1B1917] rounded-md hover:bg-[#F2EDE4] transition-colors whitespace-nowrap"
                >
                  <span>Contact Us</span>
                </a>
              </div>

              <p className="mt-8 pt-6 border-t border-[#DFD6C7] text-xs text-[#5A544E] leading-relaxed">
                {config.tagline} — Seven curated showroom departments with direct WhatsApp
                enquiry for pricing and current in-store availability.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[480px] rounded-xl overflow-hidden border border-[#DFD6C7] bg-[#F2EDE4]">
                <ImageWithFallback
                  src={SHOWROOM_MEDIA.heroShowroom}
                  alt={`Interior view of ${config.businessName} multi-category retail showroom`}
                  className="w-full h-full lg:h-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B1917]/95 via-[#1B1917]/65 to-transparent pt-16 p-6 sm:p-8">
                  <p className="text-xs uppercase tracking-widest text-[#E5C78B] font-semibold">
                    Multi-Brand Retail Experience
                  </p>
                  <p className="mt-1.5 font-display text-xl sm:text-2xl text-[#FAF8F5]">
                    Fashion, Accessories, Furniture &amp; Electronics under one roof
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY (ALL 7 CATEGORIES) */}
      <section
        id="shop-by-category"
        className="py-16 lg:py-20 bg-[#F2EDE4]/55 border-b border-[#DFD6C7]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#7D5D26] font-semibold">
                Showroom Departments
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1B1917]">
                Shop by Category
              </h2>
            </div>
            <p className="text-sm text-[#5A544E] max-w-md">
              Browse all seven showroom departments to discover stocked styles, product
              specifications, and enquire directly on WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((category, index) => (
              <a
                key={category.id}
                href={toAppHref(category.route)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(category.route);
                }}
                className={`group flex flex-col bg-white border border-[#DFD6C7] rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                  index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#EFECE6] ${
                    index === 0 ? 'aspect-[16/9] sm:aspect-[16/9] lg:aspect-[2/1]' : 'aspect-[4/3]'
                  }`}
                >
                  <ImageWithFallback
                    src={category.heroImage}
                    alt={`${category.title} collection at ${config.businessName}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-[#7D5D26] font-medium uppercase tracking-wider">
                      0{index + 1} · Department
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#1B1917]">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#5A544E] leading-relaxed">
                      {category.tagline}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#EFECE6] inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B1917] group-hover:text-[#7D5D26] transition-colors">
                    <span>Explore {category.shortTitle}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS */}
      <section className="py-16 lg:py-20 bg-[#FAF8F5] border-b border-[#DFD6C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#7D5D26] font-semibold">
                Demonstration Showcase
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1B1917]">
                Featured Collections
              </h2>
            </div>
            <p className="text-sm text-[#5A544E] max-w-lg">
              Initial sample demonstration items across fashion, watches, fragrances,
              accessories, furniture, and electronics. Replace with your live showroom stock
              in <code className="text-[#1B1917]">src/data/catalogue.ts</code>.
            </p>
          </div>

          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  config={config}
                  onViewDetails={onSelectProduct}
                />
              ))}
            </div>
          ) : (
            <div className="p-8 text-center bg-white border border-[#DFD6C7] rounded-lg">
              <p className="text-sm text-[#5A544E]">
                Live product listings are being updated. Contact our showroom on WhatsApp for
                current brands and availability.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 4. OUR SHOWROOM & WHY SHOP WITH US */}
      <section className="py-16 lg:py-20 bg-[#F2EDE4]/55 border-b border-[#DFD6C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs uppercase tracking-widest text-[#7D5D26] font-semibold">
                Our Showroom
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1B1917] text-balance">
                One Retail Destination for Apparel, Living &amp; Home Tech
              </h2>
              <p className="text-base text-[#5A544E] leading-relaxed">
                As a multi-category retail showroom, {config.businessName} curates
                products from established brands and independent manufacturers rather than
                selling a single proprietary label.
              </p>
              <p className="text-base text-[#5A544E] leading-relaxed">
                Whether you are updating everyday wardrobes, choosing a gift watch or fragrance,
                furnishing a living room, or comparing electronics models, our layout is
                organized for straightforward product discovery.
              </p>
              <div className="pt-2">
                <a
                  href={toAppHref('/about')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B1917] hover:text-[#7D5D26] transition-colors"
                >
                  <span>Read more about our showroom</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl font-semibold text-[#1B1917] mb-6">
                Why Shop With Us
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {VERIFIABLE_REASONS.map((item) => (
                  <div
                    key={item.number}
                    className="p-6 bg-white border border-[#DFD6C7] rounded-lg"
                  >
                    <p className="text-xs font-semibold text-[#7D5D26] tabular-nums">
                      {item.number}.
                    </p>
                    <h4 className="mt-2 font-display text-lg font-semibold text-[#1B1917]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm text-[#5A544E] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONTACT SECTION */}
      <section className="py-16 lg:py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#7D5D26] font-semibold">
                Plan Your Visit
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1B1917]">
                Visit or Message the Showroom
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border border-[#DFD6C7] bg-white text-[#1B1917] rounded-md hover:bg-[#F2EDE4] transition-colors cursor-pointer self-start md:self-auto"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#7D5D26]" aria-hidden="true" />
              <span>Edit Contact, WhatsApp &amp; Address</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-white border border-[#DFD6C7] rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#7D5D26] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#5A544E] font-medium">
                      Phone Number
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
                      WhatsApp Enquiry Desk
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
                    <p className="mt-1 text-sm text-[#1B1917] leading-relaxed">
                      {fullAddress}
                    </p>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-block text-xs font-semibold text-[#7D5D26] hover:underline"
                    >
                      View directions on Google Maps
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
                        Opening hours confirmed by phone or WhatsApp (editable in Store
                        Settings).
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EFECE6] flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#1B1917] text-[#FAF8F5] rounded-md hover:bg-[#322E2A] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#D4AF6A]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={toAppHref('/contact')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium border border-[#DFD6C7] text-[#1B1917] rounded-md hover:bg-[#F2EDE4] transition-colors whitespace-nowrap"
                >
                  Full Contact Page
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#F2EDE4] border border-[#DFD6C7] rounded-lg overflow-hidden min-h-[320px] flex flex-col">
              <iframe
                title={`${config.businessName} Location Map`}
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full flex-1 min-h-[320px] border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
