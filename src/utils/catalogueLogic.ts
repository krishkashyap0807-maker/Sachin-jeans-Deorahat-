export type CategoryId =
  | 'mens-fashion'
  | 'womens-fashion'
  | 'watches'
  | 'perfumes'
  | 'accessories'
  | 'furniture'
  | 'electronics';

export type PageRoute =
  | '/'
  | '/about'
  | '/mens-fashion'
  | '/womens-fashion'
  | '/watches'
  | '/perfumes'
  | '/accessories'
  | '/furniture'
  | '/electronics'
  | '/contact';

export type ProductSortOption = 'featured' | 'name-asc' | 'name-desc';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  name: string;
  brand: string;
  categoryId: CategoryId;
  categoryLabel: string;
  subcategory: string;
  price?: string;
  description: string;
  image: string;
  featured?: boolean;
  isSample?: boolean;
  specifications?: ProductSpec[];
}

export interface CategoryMeta {
  id: CategoryId;
  route: PageRoute;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  heroImage: string;
  subcategories: string[];
}

export const ALL_VALID_ROUTES: PageRoute[] = [
  '/',
  '/about',
  '/mens-fashion',
  '/womens-fashion',
  '/watches',
  '/perfumes',
  '/accessories',
  '/furniture',
  '/electronics',
  '/contact',
];

export function normalizePathname(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (ALL_VALID_ROUTES.includes(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return '/';
}

export function stripBasePath(pathname: string, baseUrl = '/'): PageRoute {
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  if (!normalizedBase || normalizedBase === '/' || normalizedBase === '.') {
    return normalizePathname(pathname);
  }
  if (pathname === normalizedBase || pathname === `${normalizedBase}/`) {
    return '/';
  }
  if (pathname.startsWith(`${normalizedBase}/`)) {
    return normalizePathname(pathname.slice(normalizedBase.length));
  }
  return normalizePathname(pathname);
}

export function buildRoutePath(route: PageRoute, baseUrl = '/'): string {
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  if (!normalizedBase || normalizedBase === '/' || normalizedBase === '.') {
    return route;
  }
  return route === '/' ? `${normalizedBase}/` : `${normalizedBase}${route}`;
}

export function shouldUseHashRouting(baseUrl = '/', hostname = '', protocol = 'https:'): boolean {
  const trimmedBase = baseUrl.trim();
  if (trimmedBase === './' || trimmedBase === '.') {
    return true;
  }
  if (protocol === 'file:') {
    return true;
  }
  if (hostname.toLowerCase().endsWith('.github.io')) {
    return true;
  }
  return false;
}

export function resolveRouteFromLocation(
  pathname: string,
  hash = '',
  baseUrl = '/'
): PageRoute {
  const trimmedHash = hash.trim();
  if (trimmedHash.startsWith('#/')) {
    return normalizePathname(trimmedHash.slice(1));
  }
  if (trimmedHash === '#' || trimmedHash === '#/') {
    return '/';
  }
  return stripBasePath(pathname, baseUrl);
}

export function buildNavigationHref(
  route: PageRoute,
  baseUrl = '/',
  useHash = false
): string {
  if (useHash) {
    return route === '/' ? '#/' : `#${route}`;
  }
  return buildRoutePath(route, baseUrl);
}

export function resolveAssetUrl(relativePath: string, baseUrl = '/'): string {
  const cleanAsset = relativePath.replace(/^\/+/, '');
  if (!baseUrl || baseUrl === '/') {
    return `/${cleanAsset}`;
  }
  if (baseUrl === './' || baseUrl === '.') {
    return `./${cleanAsset}`;
  }
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalizedBase}${cleanAsset}`;
}

export interface FilterCriteria {
  categoryId?: CategoryId;
  subcategory?: string;
  searchQuery?: string;
  sortBy?: ProductSortOption;
  hideDemoItems?: boolean;
}

export function filterProducts(
  products: ProductItem[],
  criteria: FilterCriteria
): ProductItem[] {
  const { categoryId, subcategory, searchQuery, sortBy = 'featured', hideDemoItems = false } =
    criteria;
  const query = (searchQuery || '').trim().toLowerCase();

  const filtered = products.filter((item) => {
    if (hideDemoItems && item.isSample) {
      return false;
    }
    if (categoryId && item.categoryId !== categoryId) {
      return false;
    }
    if (subcategory && subcategory !== 'All' && item.subcategory !== subcategory) {
      return false;
    }
    if (query) {
      const searchable = [
        item.name,
        item.brand,
        item.categoryLabel,
        item.subcategory,
        item.description,
        ...(item.specifications || []).map((s) => `${s.label} ${s.value}`),
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }
    return true;
  });

  if (sortBy === 'name-asc') {
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }
  if (sortBy === 'name-desc') {
    return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
  }
  return [...filtered].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}

export function getFeaturedProducts(products: ProductItem[], limit = 8): ProductItem[] {
  const featured = products.filter((p) => p.featured);
  return featured.slice(0, limit);
}

export function getCategoryByRoute(
  categories: CategoryMeta[],
  route: PageRoute
): CategoryMeta | undefined {
  return categories.find((c) => c.route === route);
}

export interface EnquiryFormInput {
  customerName: string;
  department: string;
  message: string;
}

export function validateEnquiryForm(input: EnquiryFormInput): string | null {
  if (!input.customerName.trim()) {
    return 'Please enter your name so our showroom team knows who to address.';
  }
  if (input.message.trim().length < 5) {
    return 'Please enter a brief enquiry message (at least 5 characters) about the item or category.';
  }
  return null;
}

export interface StoreSettingsValidationInput {
  businessName: string;
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  addressLine1: string;
}

export function validateStoreSettings(input: StoreSettingsValidationInput): string | null {
  if (!input.businessName.trim()) {
    return 'Please enter the business name.';
  }
  if (!input.phoneDisplay.trim()) {
    return 'Please enter a contact phone number.';
  }
  const cleanWa = input.whatsappNumber.replace(/\D/g, '');
  if (cleanWa.length < 10) {
    return 'Please enter a valid WhatsApp number including country code (e.g. 916268057508).';
  }
  const trimmedEmail = input.email.trim().toLowerCase();
  if (trimmedEmail) {
    if (trimmedEmail.endsWith('.example') || trimmedEmail.includes('@example.')) {
      return 'Placeholder .example email addresses are not allowed. Leave blank or enter a real email.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return 'Please enter a valid email address or leave the email field empty.';
    }
  }
  if (!input.addressLine1.trim()) {
    return 'Please provide the showroom address.';
  }
  return null;
}
