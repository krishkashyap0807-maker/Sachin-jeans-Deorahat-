import { useEffect } from 'react';
import { X, MessageCircle, Phone } from 'lucide-react';
import type { ProductItem } from '../utils/catalogueLogic';
import type { BusinessConfig } from '../config/businessConfig';
import { buildWhatsAppProductUrl } from '../utils/whatsapp';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductModalProps {
  product: ProductItem | null;
  config: BusinessConfig;
  onClose: () => void;
}

export function ProductModal({ product, config, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const whatsappHref = buildWhatsAppProductUrl(
    config.whatsappNumber,
    product.name,
    config.businessName
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B1917]/70 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FAF8F5] border border-[#DFD6C7] rounded-xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/95 border border-[#DFD6C7] text-[#1B1917] hover:bg-[#F2EDE4] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-[#F2EDE4] aspect-[4/3] md:aspect-auto md:h-full">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>

          <div className="p-6 sm:p-8 flex flex-col">
            <div className="flex items-center flex-wrap gap-1.5 text-xs text-[#7D5D26] font-medium uppercase tracking-wide pr-8">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.subcategory}</span>
            </div>

            <h2
              id="product-modal-title"
              className="mt-2 font-display text-2xl font-semibold text-[#1B1917]"
            >
              {product.name}
            </h2>

            <p className="mt-1 text-sm text-[#5A544E]">
              Brand: <span className="font-medium text-[#1B1917]">{product.brand}</span>
            </p>

            <p className="mt-3 text-base font-semibold text-[#1B1917] tabular-nums">
              {product.price ? product.price : 'Price & stock shared on WhatsApp / in-store'}
            </p>

            <p className="mt-4 text-sm text-[#5A544E] leading-relaxed">
              {product.description}
            </p>

            {product.specifications && product.specifications.length > 0 && (
              <div className="mt-5 pt-4 border-t border-[#DFD6C7]">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#1B1917] mb-2.5">
                  Product Specifications
                </h3>
                <dl className="space-y-2 text-sm">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-4 border-b border-[#EFECE6] pb-1.5"
                    >
                      <dt className="text-[#5A544E]">{spec.label}</dt>
                      <dd className="text-[#1B1917] font-medium text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {product.isSample && (
              <p className="mt-5 p-3 rounded-md bg-[#F2EDE4] text-xs text-[#5A544E] leading-relaxed">
                Demonstration entry: Replace this sample item in{' '}
                <code className="text-[#1B1917]">src/data/catalogue.ts</code> with actual
                brand model, photograph, and showroom pricing.
              </p>
            )}

            <div className="mt-6 pt-4 border-t border-[#DFD6C7] flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold bg-[#1B1917] text-[#FAF8F5] rounded-md hover:bg-[#322E2A] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF6A] shrink-0" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href={`tel:${config.phoneHref}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border border-[#DFD6C7] text-[#1B1917] rounded-md hover:bg-[#F2EDE4] transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Showroom</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
