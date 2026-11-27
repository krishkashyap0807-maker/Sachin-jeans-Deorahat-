import { MessageCircle, ArrowUpRight } from 'lucide-react';
import type { ProductItem } from '../utils/catalogueLogic';
import type { BusinessConfig } from '../config/businessConfig';
import { buildWhatsAppProductUrl } from '../utils/whatsapp';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductCardProps {
  product: ProductItem;
  config: BusinessConfig;
  onViewDetails: (product: ProductItem) => void;
}

export function ProductCard({ product, config, onViewDetails }: ProductCardProps) {
  const whatsappHref = buildWhatsAppProductUrl(
    config.whatsappNumber,
    product.name,
    config.businessName
  );

  return (
    <article className="group flex flex-col bg-white border border-[#DFD6C7] rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* Product Image */}
      <div className="relative aspect-[4/3] bg-[#F2EDE4] overflow-hidden">
        <ImageWithFallback
          src={product.image}
          alt={`${product.name} — ${product.categoryLabel}`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Clean Unboxed Metadata (Zero-Pill Discipline) */}
        <div className="flex items-center flex-wrap gap-1.5 text-xs text-[#7D5D26] font-medium tracking-wide uppercase">
          <span>{product.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{product.subcategory}</span>
          {product.isSample && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#5A544E] normal-case font-normal">
                Sample Demonstration
              </span>
            </>
          )}
        </div>

        <h3 className="mt-2 font-display text-lg font-semibold text-[#1B1917] leading-snug">
          {product.name}
        </h3>

        <p className="mt-1 text-xs text-[#5A544E] font-medium">
          Brand: {product.brand}
        </p>

        {/* Price displayed only when provided */}
        <p className="mt-2.5 text-sm font-semibold text-[#1B1917] tabular-nums">
          {product.price ? product.price : 'Price & availability on enquiry'}
        </p>

        <p className="mt-2 text-sm text-[#5A544E] leading-relaxed line-clamp-3">
          {product.description}
        </p>

        {/* Specifications Preview where applicable */}
        {product.specifications && product.specifications.length > 0 && (
          <dl className="mt-4 pt-3 border-t border-[#EFECE6] space-y-1.5 text-xs">
            {product.specifications.slice(0, 3).map((spec) => (
              <div key={spec.label} className="flex items-baseline justify-between gap-3">
                <dt className="text-[#5A544E] shrink-0">{spec.label}</dt>
                <dd className="text-[#1B1917] font-medium text-right truncate">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Actions */}
        <div className="mt-auto pt-5 flex items-center gap-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire on WhatsApp about ${product.name}`}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#1B1917] text-[#FAF8F5] rounded-md hover:bg-[#322E2A] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68142]"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0" aria-hidden="true" />
            <span>Enquire on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => onViewDetails(product)}
            aria-label={`View details for ${product.name}`}
            className="inline-flex items-center justify-center gap-1 px-3 py-2.5 text-xs font-medium border border-[#DFD6C7] text-[#1B1917] rounded-md hover:bg-[#F2EDE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
