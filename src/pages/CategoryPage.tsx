import { useState, useEffect } from 'react';
import { Search, ArrowLeft, X, ArrowUpDown } from 'lucide-react';
import { CATEGORIES, SAMPLE_PRODUCTS } from '../data/catalogue';
import type { BusinessConfig } from '../config/businessConfig';
import {
  filterProducts,
  type CategoryMeta,
  type PageRoute,
  type ProductItem,
  type ProductSortOption,
} from '../utils/catalogueLogic';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ProductCard } from '../components/ProductCard';
import { toAppHref } from '../utils/navigation';

interface CategoryPageProps {
  category: CategoryMeta;
  config: BusinessConfig;
  onNavigate: (route: PageRoute) => void;
  onSelectProduct: (product: ProductItem) => void;
}

export function CategoryPage({
  category,
  config,
  onNavigate,
  onSelectProduct,
}: CategoryPageProps) {
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<ProductSortOption>('featured');
  const [hideDemoItems, setHideDemoItems] = useState<boolean>(false);

  useEffect(() => {
    setSelectedSubcategory('All');
    setSearchQuery('');
    setSortBy('featured');
    setHideDemoItems(false);
  }, [category.id]);

  const filteredProducts = filterProducts(SAMPLE_PRODUCTS, {
    categoryId: category.id,
    subcategory: selectedSubcategory,
    searchQuery,
    sortBy,
    hideDemoItems,
  });

  const hasDemoEntries = filteredProducts.some((p) => p.isSample);
  const hasActiveFilters =
    selectedSubcategory !== 'All' || searchQuery.trim().length > 0 || hideDemoItems;

  const otherCategories = CATEGORIES.filter((c) => c.id !== category.id);

  const resetAllFilters = () => {
    setSelectedSubcategory('All');
    setSearchQuery('');
    setSortBy('featured');
    setHideDemoItems(false);
  };

  return (
    <div className="bg-[#FAF8F5]">
      {/* Department Quick-Switcher Bar */}
      <div className="border-b border-[#DFD6C7] bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 overflow-x-auto">
          <nav
            aria-label="Switch showroom department"
            className="flex items-center gap-2 min-w-max"
          >
            {CATEGORIES.map((dept) => {
              const isCurrent = dept.id === category.id;
              return (
                <a
                  key={dept.id}
                  href={toAppHref(dept.route)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(dept.route);
                  }}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isCurrent
                      ? 'bg-[#1B1917] text-[#FAF8F5]'
                      : 'text-[#5A544E] hover:bg-[#F2EDE4] hover:text-[#1B1917]'
                  }`}
                >
                  {dept.shortTitle}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Category Header */}
      <section className="border-b border-[#DFD6C7] bg-[#F2EDE4]/55">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <nav aria-label="Breadcrumb" className="mb-6">
            <a
              href={toAppHref('/')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A544E] hover:text-[#1B1917] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </a>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-widest text-[#7D5D26] font-semibold">
                {config.businessName} · Department Catalogue
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#1B1917] text-balance">
                {category.title}
              </h1>
              <p className="mt-4 text-base text-[#5A544E] leading-relaxed max-w-2xl">
                {category.description}
              </p>
              <p className="mt-4 text-xs text-[#5A544E]">
                Click <strong className="text-[#1B1917]">Enquire on WhatsApp</strong> on any item
                to request current showroom pricing and in-store availability.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#DFD6C7] bg-[#EFECE6]">
                <ImageWithFallback
                  src={category.heroImage}
                  alt={category.title}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter, Sort & Search Bar */}
      <section className="border-b border-[#DFD6C7] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Subcategory Filter Buttons */}
            <div
              role="group"
              aria-label={`Filter ${category.title} by subcategory`}
              className="flex flex-wrap items-center gap-2"
            >
              {category.subcategories.map((sub) => {
                const isActive = selectedSubcategory === sub;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubcategory(sub)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1B1917] text-[#FAF8F5]'
                        : 'bg-[#F2EDE4] text-[#5A544E] hover:text-[#1B1917] hover:bg-[#E7E0D3]'
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>

            {/* Search & Sort Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <div className="relative w-full sm:w-64">
                <Search
                  className="w-4 h-4 text-[#5A544E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label={`Search within ${category.title}`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search ${category.shortTitle.toLowerCase()}...`}
                  className="w-full pl-9 pr-8 py-2 text-sm bg-[#FAF8F5] border border-[#DFD6C7] rounded-md text-[#1B1917] placeholder:text-[#5A544E]/70 focus:outline-none focus:border-[#A68142]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5A544E] hover:text-[#1B1917] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <div className="relative flex items-center">
                <ArrowUpDown
                  className="w-3.5 h-3.5 text-[#5A544E] absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  aria-label={`Sort ${category.title}`}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as ProductSortOption)}
                  className="w-full sm:w-auto pl-8 pr-4 py-2 text-xs font-medium bg-[#FAF8F5] border border-[#DFD6C7] rounded-md text-[#1B1917] focus:outline-none focus:border-[#A68142] cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="name-asc">Sort: Name (A–Z)</option>
                  <option value="name-desc">Sort: Name (Z–A)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {hasDemoEntries && (
            <div className="mb-6 p-4 rounded-lg bg-[#F2EDE4] border border-[#DFD6C7] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#5A544E]">
              <span>
                <strong className="text-[#1B1917]">Demonstration Catalogue Notice:</strong>{' '}
                Entries marked <em>Sample Demonstration</em> represent showroom categories
                and can be replaced with live inventory in{' '}
                <code className="text-[#1B1917]">src/data/catalogue.ts</code>.
              </span>
              <button
                type="button"
                onClick={() => setHideDemoItems(true)}
                className="text-xs font-semibold text-[#1B1917] underline hover:text-[#7D5D26] whitespace-nowrap cursor-pointer self-start sm:self-auto"
              >
                Hide demonstration items
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 text-xs text-[#5A544E]">
            <p className="tabular-nums">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'entry' : 'entries'} in{' '}
              <span className="font-semibold text-[#1B1917]">
                {selectedSubcategory === 'All' ? category.title : selectedSubcategory}
              </span>
            </p>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-semibold text-[#7D5D26] hover:underline cursor-pointer"
              >
                Clear all filters
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  config={config}
                  onViewDetails={onSelectProduct}
                />
              ))}
            </div>
          ) : (
            <div className="py-16 px-6 text-center bg-white border border-[#DFD6C7] rounded-lg">
              <h2 className="font-display text-2xl font-semibold text-[#1B1917]">
                {hideDemoItems
                  ? 'Live inventory entries not yet added'
                  : 'No matching items found'}
              </h2>
              <p className="mt-2 text-sm text-[#5A544E] max-w-md mx-auto">
                {hideDemoItems
                  ? `No non-demonstration items have been added to ${category.title} yet. Show demonstration entries or enquire on WhatsApp for current in-store stock.`
                  : `No catalogue entries matched your current filter or search term. Reset filters to view all ${category.title.toLowerCase()} entries.`}
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-5 px-5 py-2.5 text-xs font-semibold bg-[#1B1917] text-[#FAF8F5] rounded-md hover:bg-[#322E2A] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Cross-Category Navigation */}
      <section className="py-12 border-t border-[#DFD6C7] bg-[#F2EDE4]/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-[#1B1917] mb-6">
            Explore Other Departments
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {otherCategories.map((other) => (
              <a
                key={other.id}
                href={toAppHref(other.route)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(other.route);
                }}
                className="p-4 bg-white border border-[#DFD6C7] rounded-lg hover:border-[#A68142] transition-colors"
              >
                <p className="font-display text-base font-semibold text-[#1B1917]">
                  {other.shortTitle}
                </p>
                <p className="mt-1 text-xs text-[#5A544E] line-clamp-2">
                  {other.tagline}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
