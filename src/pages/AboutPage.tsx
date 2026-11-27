import { ArrowRight, MessageCircle } from 'lucide-react';
import { CATEGORIES } from '../data/catalogue';
import { BRAND_LOGO_URL, SHOWROOM_MEDIA } from '../data/media';
import type { BusinessConfig } from '../config/businessConfig';
import type { PageRoute } from '../utils/catalogueLogic';
import { buildWhatsAppGeneralUrl } from '../utils/whatsapp';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { toAppHref } from '../utils/navigation';

interface AboutPageProps {
  config: BusinessConfig;
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ config, onNavigate }: AboutPageProps) {
  const whatsappUrl = buildWhatsAppGeneralUrl(config.whatsappNumber, config.businessName);

  return (
    <div className="bg-[#FAF8F5]">
      {/* About Hero */}
      <section className="border-b border-[#DFD6C7] bg-[#F2EDE4]/55">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND_LOGO_URL}
                  alt="Sachin Jeans & Furniture Emblem"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-[#C49B54]/70 shrink-0"
                />
                <p className="text-xs uppercase tracking-widest text-[#7D5D26] font-semibold">
                  About Our Showroom
                </p>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#1B1917] text-balance">
                A Multi-Category Retail Showroom Built Around Convenience &amp; Choice
              </h1>
              <p className="text-base text-[#5A544E] leading-relaxed">
                {config.businessName} operates as a multi-brand retail showroom—bringing
                together apparel, watches, perfumes, fashion accessories, furniture, and
                electronics from different established brands and product manufacturers.
              </p>
              <p className="text-base text-[#5A544E] leading-relaxed">
                We do not manufacture clothing or furniture under a proprietary factory label;
                instead, we focus on curating varied styles, dependable household options, and
                practical product choices in one accessible showroom.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#DFD6C7] bg-[#EFECE6]">
                <ImageWithFallback
                  src={SHOWROOM_MEDIA.heroShowroom}
                  alt="Sachin Jeans & Furniture retail showroom gallery"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Carry */}
      <section className="py-16 lg:py-20 border-b border-[#DFD6C7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs uppercase tracking-widest text-[#7D5D26] font-semibold">
              Departments Under One Roof
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#1B1917]">
              Seven Categories Across Wardrobe &amp; Home
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="p-6 bg-white border border-[#DFD6C7] rounded-lg flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#1B1917]">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5A544E] leading-relaxed">
                    {cat.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#EFECE6]">
                  <a
                    href={toAppHref(cat.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(cat.route);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B1917] hover:text-[#7D5D26]"
                  >
                    <span>Browse {cat.shortTitle}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Assistance */}
      <section className="py-16 bg-[#F2EDE4]/55">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-semibold text-[#1B1917]">
            Have a Specific Brand, Size, or Model in Mind?
          </h2>
          <p className="mt-3 text-base text-[#5A544E]">
            Message our showroom desk on WhatsApp or visit us in person to confirm current
            stock, dimensions, and pricing.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#1B1917] text-[#FAF8F5] rounded-md hover:bg-[#322E2A]"
            >
              <MessageCircle className="w-4 h-4 text-[#D4AF6A]" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
            <a
              href={toAppHref('/contact')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium border border-[#DFD6C7] bg-white text-[#1B1917] rounded-md hover:bg-[#F2EDE4]"
            >
              <span>View Address &amp; Hours</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
