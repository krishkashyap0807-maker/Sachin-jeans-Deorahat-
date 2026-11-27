import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BUSINESS_CONFIG,
  formatFullAddress,
  hasConfiguredEmail,
  hasConfiguredHours,
  mergeBusinessConfig,
} from '../config/businessConfig';
import {
  buildGoogleMapsUrl,
  buildProductEnquiryMessage,
  buildWhatsAppGeneralUrl,
  buildWhatsAppProductUrl,
  sanitizePhoneForWhatsApp,
} from './whatsapp';
import {
  buildNavigationHref,
  buildRoutePath,
  filterProducts,
  getFeaturedProducts,
  normalizePathname,
  resolveAssetUrl,
  resolveRouteFromLocation,
  shouldUseHashRouting,
  stripBasePath,
  validateEnquiryForm,
  validateStoreSettings,
  type ProductItem,
} from './catalogueLogic';

const MOCK_PRODUCTS: ProductItem[] = [
  {
    id: 'p1',
    name: 'Zeta Denim Jeans',
    brand: 'Multi-Brand Selection (Sample)',
    categoryId: 'mens-fashion',
    categoryLabel: "Men's Fashion",
    subcategory: 'Jeans',
    description: 'Sample straight-cut indigo denim demonstration entry.',
    image: '/sample.jpg',
    featured: true,
    isSample: true,
  },
  {
    id: 'p2',
    name: 'Alpha Three-Seater Fabric Sofa',
    brand: 'Furniture Brand (Sample)',
    categoryId: 'furniture',
    categoryLabel: 'Furniture',
    subcategory: 'Sofas',
    price: '₹28,500',
    description: 'Live furniture entry.',
    image: '/sample-sofa.jpg',
    featured: false,
    isSample: false,
    specifications: [{ label: 'Seating Capacity', value: '3 Seater' }],
  },
  {
    id: 'p3',
    name: 'Beta Smart LED Television',
    brand: 'Electronics Brand (Sample)',
    categoryId: 'electronics',
    categoryLabel: 'Electronics',
    subcategory: 'Televisions & Audio',
    description: 'Sample television demonstration entry.',
    image: '/sample-tv.jpg',
    featured: true,
    isSample: true,
    specifications: [
      { label: 'Model', value: 'Sample Model Code' },
      { label: 'Display', value: '4K UHD Panel (Sample)' },
    ],
  },
];

test('sanitizePhoneForWhatsApp strips non-digits and falls back to 916268057508', () => {
  assert.equal(sanitizePhoneForWhatsApp('+91 62680-57508'), '916268057508');
  assert.equal(sanitizePhoneForWhatsApp(''), '916268057508');
});

test('hasConfiguredEmail rejects empty, invalid, and .example placeholders', () => {
  assert.equal(hasConfiguredEmail(''), false);
  assert.equal(hasConfiguredEmail('contact@sachinjeansfurniture.example'), false);
  assert.equal(hasConfiguredEmail('not-an-email'), false);
  assert.equal(hasConfiguredEmail('sales@sachinshowroom.in'), true);
});

test('hasConfiguredHours returns false when empty and true when set', () => {
  assert.equal(hasConfiguredHours(DEFAULT_BUSINESS_CONFIG), false);
  const withHours = mergeBusinessConfig(DEFAULT_BUSINESS_CONFIG, {
    weekdaysHours: 'Mon-Sat: 10 AM - 8 PM',
  });
  assert.equal(hasConfiguredHours(withHours), true);
});

test('buildProductEnquiryMessage generates exact requested WhatsApp template', () => {
  const msg = buildProductEnquiryMessage('Zeta Denim Jeans');
  assert.equal(
    msg,
    'Hello, I am interested in Zeta Denim Jeans at Sachin Jeans & Furniture. Please share the price and availability.'
  );
});

test('buildWhatsAppProductUrl and buildWhatsAppGeneralUrl use configured WhatsApp number', () => {
  const productUrl = buildWhatsAppProductUrl('916268057508', 'Beta Smart LED Television');
  assert.ok(productUrl.startsWith('https://wa.me/916268057508?text='));
  assert.ok(
    productUrl.includes(
      encodeURIComponent(
        'Hello, I am interested in Beta Smart LED Television at Sachin Jeans & Furniture. Please share the price and availability.'
      )
    )
  );

  const generalUrl = buildWhatsAppGeneralUrl('916268057508', 'Sachin Jeans & Furniture');
  assert.ok(generalUrl.startsWith('https://wa.me/916268057508?text='));
});

test('mergeBusinessConfig updates adjustable details and suppresses .example emails', () => {
  const merged = mergeBusinessConfig(DEFAULT_BUSINESS_CONFIG, {
    phoneDisplay: '+91 99887 76655',
    whatsappNumber: '919988776655',
    email: 'fake@domain.example',
    addressLine1: 'Shop 45, Station Road',
    addressLine2: 'Gol Bazar',
    cityStatePostal: 'Devarhat',
  });

  assert.equal(merged.phoneDisplay, '+91 99887 76655');
  assert.equal(merged.phoneHref, '+919988776655');
  assert.equal(merged.whatsappNumber, '919988776655');
  assert.equal(merged.email, '');
  assert.equal(
    formatFullAddress(merged),
    'Shop 45, Station Road, Gol Bazar, Devarhat'
  );
});

test('filterProducts supports category, subcategory, search, sortBy, and hideDemoItems', () => {
  assert.equal(filterProducts(MOCK_PRODUCTS, { categoryId: 'mens-fashion' }).length, 1);
  assert.equal(
    filterProducts(MOCK_PRODUCTS, { categoryId: 'furniture', subcategory: 'Sofas' }).length,
    1
  );
  assert.equal(filterProducts(MOCK_PRODUCTS, { searchQuery: '4K UHD' }).length, 1);
  assert.equal(filterProducts(MOCK_PRODUCTS, { hideDemoItems: true }).length, 1);

  const sortedAsc = filterProducts(MOCK_PRODUCTS, { sortBy: 'name-asc' });
  assert.equal(sortedAsc[0].id, 'p2');
  assert.equal(sortedAsc[2].id, 'p1');
});

test('validateEnquiryForm and validateStoreSettings catch invalid inputs', () => {
  assert.ok(
    validateEnquiryForm({ customerName: '', department: 'Watches', message: 'Check stock' })
  );
  assert.ok(
    validateEnquiryForm({ customerName: 'Amit', department: 'Watches', message: 'Hi' })
  );
  assert.equal(
    validateEnquiryForm({
      customerName: 'Amit',
      department: 'Watches',
      message: 'Please share availability of men watches.',
    }),
    null
  );

  assert.ok(
    validateStoreSettings({
      businessName: 'Sachin Jeans & Furniture',
      phoneDisplay: '+91 62680 57508',
      whatsappNumber: '916268057508',
      email: 'test@showroom.example',
      addressLine1: 'Gol Bazar, Devarhat',
    })
  );
  assert.equal(
    validateStoreSettings({
      businessName: 'Sachin Jeans & Furniture',
      phoneDisplay: '+91 62680 57508',
      whatsappNumber: '916268057508',
      email: '',
      addressLine1: 'Gol Bazar, Devarhat',
    }),
    null
  );
});

test('getFeaturedProducts returns only featured items up to limit', () => {
  const featured = getFeaturedProducts(MOCK_PRODUCTS, 4);
  assert.equal(featured.length, 2);
  assert.ok(featured.every((p) => p.featured));
});

test('normalizePathname resolves all 10 routes and falls back to /', () => {
  assert.equal(normalizePathname('/mens-fashion/'), '/mens-fashion');
  assert.equal(normalizePathname('/contact'), '/contact');
  assert.equal(normalizePathname('/unknown-route'), '/');
});

test('stripBasePath and buildRoutePath support GitHub Pages subpaths and root domains', () => {
  assert.equal(stripBasePath('/mens-fashion', '/'), '/mens-fashion');
  assert.equal(
    stripBasePath('/sachin-jeans-furniture/mens-fashion', '/sachin-jeans-furniture/'),
    '/mens-fashion'
  );
  assert.equal(
    stripBasePath('/sachin-jeans-furniture/', '/sachin-jeans-furniture/'),
    '/'
  );
  assert.equal(
    buildRoutePath('/furniture', '/sachin-jeans-furniture/'),
    '/sachin-jeans-furniture/furniture'
  );
  assert.equal(buildRoutePath('/', '/sachin-jeans-furniture/'), '/sachin-jeans-furniture/');
  assert.equal(buildRoutePath('/contact', '/'), '/contact');
});

test('buildGoogleMapsUrl builds encoded search URL', () => {
  const url = buildGoogleMapsUrl('Gol Bazar, Devarhat');
  assert.equal(
    url,
    'https://www.google.com/maps/search/?api=1&query=Gol%20Bazar%2C%20Devarhat'
  );
});

test('GitHub Pages hash routing and relative asset resolution work cleanly', () => {
  assert.equal(shouldUseHashRouting('./', 'localhost', 'http:'), true);
  assert.equal(shouldUseHashRouting('/', 'username.github.io', 'https:'), true);
  assert.equal(shouldUseHashRouting('/', 'localhost', 'http:'), false);

  assert.equal(
    resolveRouteFromLocation('/sachin-jeans-furniture/', '#/mens-fashion', './'),
    '/mens-fashion'
  );
  assert.equal(
    resolveRouteFromLocation('/sachin-jeans-furniture/', '#/', './'),
    '/'
  );
  assert.equal(
    resolveRouteFromLocation('/contact', '', '/'),
    '/contact'
  );

  assert.equal(buildNavigationHref('/furniture', './', true), '#/furniture');
  assert.equal(buildNavigationHref('/', './', true), '#/');
  assert.equal(buildNavigationHref('/about', '/', false), '/about');

  assert.equal(
    resolveAssetUrl('business-config.json', './'),
    './business-config.json'
  );
  assert.equal(
    resolveAssetUrl('/assets/aistudio/logo.png', './'),
    './assets/aistudio/logo.png'
  );
  assert.equal(
    resolveAssetUrl('business-config.json', '/sachin-jeans-furniture/'),
    '/sachin-jeans-furniture/business-config.json'
  );
});
