import { SHOWROOM_MEDIA } from './media';
import type { CategoryMeta, ProductItem } from '../utils/catalogueLogic';

/**
 * PRODUCT CATEGORIES CONFIGURATION
 * -------------------------------------------------------------------------
 * All 7 core showroom departments and their navigable subcategories.
 */
export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'mens-fashion',
    route: '/mens-fashion',
    title: "Men's Collection",
    shortTitle: "Men's Fashion",
    tagline: 'Denim, shirting, trousers & everyday wardrobe essentials',
    description:
      'Explore men’s apparel from multiple established clothing brands — including jeans, casual and formal shirts, T-shirts, trousers, and coordinated men’s accessories.',
    heroImage: SHOWROOM_MEDIA.mensFashion,
    subcategories: [
      'All',
      'Jeans',
      'Shirts',
      'T-Shirts',
      'Trousers',
      'Casual Wear',
      'Formal Wear',
      "Men's Accessories",
    ],
  },
  {
    id: 'womens-fashion',
    route: '/womens-fashion',
    title: "Women's Collection",
    shortTitle: "Women's Fashion",
    tagline: 'Ethnic silhouettes, western staples, tops & denim',
    description:
      'Discover women’s ethnic wear, western wear, tops, jeans, casual outfits, and seasonal multi-brand fashion collections curated for daily comfort and special occasions.',
    heroImage: SHOWROOM_MEDIA.womensFashion,
    subcategories: [
      'All',
      'Ethnic Wear',
      'Western Wear',
      'Tops',
      'Jeans',
      'Casual Wear',
      'Fashion Collections',
    ],
  },
  {
    id: 'watches',
    route: '/watches',
    title: 'Watches',
    shortTitle: 'Watches',
    tagline: 'Men’s and women’s timepieces across classic and modern styles',
    description:
      'Browse analog, dress, and everyday wristwatches from multiple watchmakers — available in stainless steel bracelets, leather straps, and contemporary dial finishes.',
    heroImage: SHOWROOM_MEDIA.watches,
    subcategories: [
      'All',
      "Men's Watches",
      "Women's Watches",
      'Classic & Dress Styles',
      'Everyday & Chronograph',
    ],
  },
  {
    id: 'perfumes',
    route: '/perfumes',
    title: 'Perfumes',
    shortTitle: 'Perfumes',
    tagline: 'Men’s & women’s fragrances across woody, floral & fresh notes',
    description:
      'Explore Eau de Parfum, Eau de Toilette, and everyday fragrance collections for men and women from established fragrance houses.',
    heroImage: SHOWROOM_MEDIA.perfumes,
    subcategories: [
      'All',
      "Men's Fragrances",
      "Women's Fragrances",
      'Fragrance Collections',
    ],
  },
  {
    id: 'accessories',
    route: '/accessories',
    title: 'Fashion Accessories',
    shortTitle: 'Accessories',
    tagline: 'Belts, wallets, eyewear & everyday finishing touches',
    description:
      'Complete your wardrobe with formal and casual leather belts, wallets, eyewear, and other practical fashion accessories stocked in our showroom.',
    heroImage: SHOWROOM_MEDIA.accessories,
    subcategories: ['All', 'Belts', 'Other Available Accessories'],
  },
  {
    id: 'furniture',
    route: '/furniture',
    title: 'Furniture',
    shortTitle: 'Furniture',
    tagline: 'Sofas, beds, wardrobes, tables & chairs for modern homes',
    description:
      'Furnish living rooms, bedrooms, and dining spaces with sofas, beds, wardrobes, tables, chairs, and home storage solutions sourced from trusted furniture manufacturers.',
    heroImage: SHOWROOM_MEDIA.furniture,
    subcategories: [
      'All',
      'Sofas',
      'Beds',
      'Wardrobes',
      'Tables',
      'Chairs',
      'Other Furniture Products',
    ],
  },
  {
    id: 'electronics',
    route: '/electronics',
    title: 'Electronics',
    shortTitle: 'Electronics',
    tagline: 'Home entertainment, appliances & everyday electronics',
    description:
      'Compare brand models and technical specifications on televisions, audio systems, home appliances, and everyday electronics available at our showroom.',
    heroImage: SHOWROOM_MEDIA.electronics,
    subcategories: [
      'All',
      'Televisions & Audio',
      'Home Appliances',
      'Smart & Personal Electronics',
    ],
  },
];

/**
 * SAMPLE PRODUCT CATALOGUE (DEMONSTRATION ENTRIES)
 * -------------------------------------------------------------------------
 * HOW TO ADD OR UPDATE PRODUCTS:
 * 1. Copy an existing object in the array below.
 * 2. Update `id`, `name`, `brand` (actual manufacturer/brand name), `categoryId`,
 *    `subcategory`, `description`, and optional `price` (e.g. '₹1,999').
 * 3. Replace `image` with your real product photograph path or imported asset.
 * 4. Set `isSample: false` once you replace demonstration entries with real stock.
 */
export const SAMPLE_PRODUCTS: ProductItem[] = [
  // --- A. MEN'S FASHION ---
  {
    id: 'mf-jeans-01',
    name: 'Sample Indigo Stretch Denim Jeans',
    brand: 'Established Denim Brand (Sample)',
    categoryId: 'mens-fashion',
    categoryLabel: "Men's Fashion",
    subcategory: 'Jeans',
    description:
      'Sample product entry representing classic indigo five-pocket denim jeans available in slim, tapered, and regular fits across stocked brands.',
    image: SHOWROOM_MEDIA.mensFashion,
    featured: true,
    isSample: true,
    specifications: [
      { label: 'Category', value: "Men's Jeans" },
      { label: 'Fits Available', value: 'Slim / Regular / Tapered (Sample)' },
      { label: 'Fabric', value: 'Cotton Stretch Denim (Sample)' },
    ],
  },
  {
    id: 'mf-shirt-01',
    name: 'Sample Textured Cotton Formal & Casual Shirt',
    brand: 'Multi-Brand Shirting (Sample)',
    categoryId: 'mens-fashion',
    categoryLabel: "Men's Fashion",
    subcategory: 'Shirts',
    description:
      'Sample entry for crisp button-down cotton and linen-blend shirts suited for office wear and weekend dressing.',
    image: SHOWROOM_MEDIA.mensFashion,
    isSample: true,
    specifications: [
      { label: 'Style', value: 'Full Sleeve / Button-Down (Sample)' },
      { label: 'Collar', value: 'Spread & Classic Collar Options' },
    ],
  },
  {
    id: 'mf-tshirt-01',
    name: 'Sample Crew Neck & Polo T-Shirt Range',
    brand: 'Apparel Brand Placeholder',
    categoryId: 'mens-fashion',
    categoryLabel: "Men's Fashion",
    subcategory: 'T-Shirts',
    description:
      'Sample demonstration item for combed cotton crew-neck tees and breathable knit polo shirts in seasonal solid shades.',
    image: SHOWROOM_MEDIA.mensFashion,
    isSample: true,
    specifications: [
      { label: 'Neckline', value: 'Crew Neck & Collar Polo (Sample)' },
      { label: 'Material', value: 'Combed Cotton Knit (Sample)' },
    ],
  },
  {
    id: 'mf-trousers-01',
    name: 'Sample Pleated & Chino Trousers',
    brand: 'Menswear Brand Placeholder',
    categoryId: 'mens-fashion',
    categoryLabel: "Men's Fashion",
    subcategory: 'Trousers',
    description:
      'Sample entry for tailored cotton chinos and formal pleated trousers in neutral charcoal, khaki, and stone tones.',
    image: SHOWROOM_MEDIA.mensFashion,
    isSample: true,
    specifications: [
      { label: 'Wear Type', value: 'Smart Casual & Office (Sample)' },
      { label: 'Waist Sizes', value: 'Check in-store size availability' },
    ],
  },
  {
    id: 'mf-casual-01',
    name: 'Sample Weekend Casual Wear Set',
    brand: 'Multi-Brand Selection (Sample)',
    categoryId: 'mens-fashion',
    categoryLabel: "Men's Fashion",
    subcategory: 'Casual Wear',
    description:
      'Sample casual wear pairing featuring relaxed overshirts, breathable tees, and everyday denim.',
    image: SHOWROOM_MEDIA.mensFashion,
    isSample: true,
  },
  {
    id: 'mf-formal-01',
    name: 'Sample Two-Piece Formal Wear Pairing',
    brand: 'Formalwear Brand Placeholder',
    categoryId: 'mens-fashion',
    categoryLabel: "Men's Fashion",
    subcategory: 'Formal Wear',
    description:
      'Sample formal menswear selection including structured shirts, tailored trousers, and matching blazers.',
    image: SHOWROOM_MEDIA.mensFashion,
    isSample: true,
  },
  {
    id: 'mf-acc-01',
    name: "Sample Men's Gift & Styling Accessories",
    brand: 'Accessories Brand Placeholder',
    categoryId: 'mens-fashion',
    categoryLabel: "Men's Fashion",
    subcategory: "Men's Accessories",
    description:
      'Sample entry covering pocket squares, ties, socks, and coordinated men’s wardrobe accessories stocked in-store.',
    image: SHOWROOM_MEDIA.accessories,
    isSample: true,
  },

  // --- B. WOMEN'S FASHION ---
  {
    id: 'wf-ethnic-01',
    name: 'Sample Embroidered Straight Kurta Set',
    brand: 'Ethnicwear Brand Placeholder',
    categoryId: 'womens-fashion',
    categoryLabel: "Women's Fashion",
    subcategory: 'Ethnic Wear',
    description:
      'Sample demonstration product for cotton-silk and breathable festive kurtas, dupattas, and ethnic sets.',
    image: SHOWROOM_MEDIA.womensFashion,
    featured: true,
    isSample: true,
    specifications: [
      { label: 'Category', value: "Women's Ethnic Wear" },
      { label: 'Work', value: 'Thread Embroidery (Sample)' },
    ],
  },
  {
    id: 'wf-western-01',
    name: 'Sample Tailored Linen Blend Western Wear',
    brand: 'Westernwear Brand Placeholder',
    categoryId: 'womens-fashion',
    categoryLabel: "Women's Fashion",
    subcategory: 'Western Wear',
    description:
      'Sample entry for structured western dresses, co-ord sets, and smart everyday silhouettes.',
    image: SHOWROOM_MEDIA.womensFashion,
    isSample: true,
  },
  {
    id: 'wf-tops-01',
    name: 'Sample Relaxed Woven Tunic & Tops',
    brand: 'Womenswear Brand Placeholder',
    categoryId: 'womens-fashion',
    categoryLabel: "Women's Fashion",
    subcategory: 'Tops',
    description:
      'Sample demonstration item for crisp everyday blouses, printed tops, and collared workwear shirts.',
    image: SHOWROOM_MEDIA.womensFashion,
    isSample: true,
  },
  {
    id: 'wf-jeans-01',
    name: 'Sample High-Rise Straight Women’s Jeans',
    brand: 'Denim Brand Placeholder',
    categoryId: 'womens-fashion',
    categoryLabel: "Women's Fashion",
    subcategory: 'Jeans',
    description:
      'Sample denim entry showcasing high-rise straight, wide-leg, and skinny-fit women’s jeans.',
    image: SHOWROOM_MEDIA.womensFashion,
    isSample: true,
  },
  {
    id: 'wf-casual-01',
    name: 'Sample Everyday Casual Lounge & Daywear',
    brand: 'Multi-Brand Selection (Sample)',
    categoryId: 'womens-fashion',
    categoryLabel: "Women's Fashion",
    subcategory: 'Casual Wear',
    description:
      'Sample casual wear range designed for breathable all-day comfort across seasons.',
    image: SHOWROOM_MEDIA.womensFashion,
    isSample: true,
  },
  {
    id: 'wf-collection-01',
    name: 'Sample Seasonal Fashion Collection Showcase',
    brand: 'Curated Multi-Brand (Sample)',
    categoryId: 'womens-fashion',
    categoryLabel: "Women's Fashion",
    subcategory: 'Fashion Collections',
    description:
      'Sample seasonal collection highlight featuring coordinated ethnic and contemporary western arrivals.',
    image: SHOWROOM_MEDIA.womensFashion,
    isSample: true,
  },

  // --- C. WATCHES ---
  {
    id: 'wt-men-01',
    name: 'Sample Classic Brushed Steel Dress Watch',
    brand: 'Watchmaker Brand Placeholder',
    categoryId: 'watches',
    categoryLabel: 'Watches',
    subcategory: "Men's Watches",
    description:
      'Sample men’s timepiece entry representing stainless-steel bracelet watches and formal leather-strap models.',
    image: SHOWROOM_MEDIA.watches,
    featured: true,
    isSample: true,
    specifications: [
      { label: 'Movement', value: 'Quartz / Automatic (Sample)' },
      { label: 'Case Material', value: 'Stainless Steel (Sample)' },
      { label: 'Strap Options', value: 'Metal Bracelet / Leather' },
    ],
  },
  {
    id: 'wt-women-01',
    name: 'Sample Champagne Dial Women’s Wristwatch',
    brand: 'Watchmaker Brand Placeholder',
    categoryId: 'watches',
    categoryLabel: 'Watches',
    subcategory: "Women's Watches",
    description:
      'Sample women’s wristwatch entry featuring slim-profile cases, champagne or mother-of-pearl dials, and delicate straps.',
    image: SHOWROOM_MEDIA.watches,
    isSample: true,
    specifications: [
      { label: 'Dial Style', value: 'Minimalist Analog (Sample)' },
      { label: 'Strap', value: 'Leather / Mesh Bracelet (Sample)' },
    ],
  },
  {
    id: 'wt-style-01',
    name: 'Sample Multi-Dial Chronograph & Casual Watch',
    brand: 'Watch Brand Placeholder',
    categoryId: 'watches',
    categoryLabel: 'Watches',
    subcategory: 'Everyday & Chronograph',
    description:
      'Sample entry representing sporty chronographs and versatile everyday timepieces stocked across brands.',
    image: SHOWROOM_MEDIA.watches,
    isSample: true,
    specifications: [
      { label: 'Water Resistance', value: 'Model-dependent (Enquire in-store)' },
      { label: 'Display', value: 'Analog Multi-Dial (Sample)' },
    ],
  },
  {
    id: 'wt-classic-01',
    name: 'Sample Heritage Leather Strap Timepiece',
    brand: 'Watch Brand Placeholder',
    categoryId: 'watches',
    categoryLabel: 'Watches',
    subcategory: 'Classic & Dress Styles',
    description:
      'Sample dress timepiece designed for formal occasions and gifting.',
    image: SHOWROOM_MEDIA.watches,
    isSample: true,
  },

  // --- D. PERFUMES ---
  {
    id: 'pf-men-01',
    name: "Sample Woody & Amber Men's Eau de Parfum",
    brand: 'Fragrance House Placeholder',
    categoryId: 'perfumes',
    categoryLabel: 'Perfumes',
    subcategory: "Men's Fragrances",
    description:
      'Sample fragrance entry representing aromatic, woody, and warm spice compositions for men.',
    image: SHOWROOM_MEDIA.perfumes,
    featured: true,
    isSample: true,
    specifications: [
      { label: 'Concentration', value: 'Eau de Parfum / EDT (Sample)' },
      { label: 'Bottle Sizes', value: '50ml / 100ml Options (Sample)' },
    ],
  },
  {
    id: 'pf-women-01',
    name: "Sample Floral & Musk Women's Fragrance",
    brand: 'Fragrance House Placeholder',
    categoryId: 'perfumes',
    categoryLabel: 'Perfumes',
    subcategory: "Women's Fragrances",
    description:
      'Sample women’s perfume entry highlighting fresh floral, citrus, and soft musk fragrance profiles.',
    image: SHOWROOM_MEDIA.perfumes,
    isSample: true,
    specifications: [
      { label: 'Notes Profile', value: 'Floral & Soft Amber (Sample)' },
      { label: 'Packaging', value: 'Sealed Retail Box' },
    ],
  },
  {
    id: 'pf-coll-01',
    name: 'Sample Signature Gift & Discovery Fragrance Set',
    brand: 'Multi-Brand Fragrance (Sample)',
    categoryId: 'perfumes',
    categoryLabel: 'Perfumes',
    subcategory: 'Fragrance Collections',
    description:
      'Sample multi-bottle gift sets and unisex fragrance collections available for in-store testing.',
    image: SHOWROOM_MEDIA.perfumes,
    isSample: true,
  },

  // --- E. FASHION ACCESSORIES ---
  {
    id: 'ac-belt-01',
    name: 'Sample Reversible Full-Grain Leather Belt',
    brand: 'Leathercraft Brand Placeholder',
    categoryId: 'accessories',
    categoryLabel: 'Fashion Accessories',
    subcategory: 'Belts',
    description:
      'Sample belt entry representing formal black/brown reversible leather belts and casual brass-buckle styles.',
    image: SHOWROOM_MEDIA.accessories,
    featured: true,
    isSample: true,
    specifications: [
      { label: 'Material', value: 'Leather / Brass Buckle (Sample)' },
      { label: 'Sizes', value: 'Standard Waist Sizes Available' },
    ],
  },
  {
    id: 'ac-other-01',
    name: 'Sample Leather Wallet & Classic Eyewear',
    brand: 'Accessories Brand Placeholder',
    categoryId: 'accessories',
    categoryLabel: 'Fashion Accessories',
    subcategory: 'Other Available Accessories',
    description:
      'Sample retail item for bi-fold leather wallets, cardholders, sunglasses, and everyday carry accessories.',
    image: SHOWROOM_MEDIA.accessories,
    isSample: true,
    specifications: [
      { label: 'Items Included', value: 'Wallets, Cardholders, Sunglasses' },
    ],
  },

  // --- F. FURNITURE ---
  {
    id: 'fn-sofa-01',
    name: 'Sample Upholstered Three-Seater Living Sofa',
    brand: 'Furniture Manufacturer (Sample)',
    categoryId: 'furniture',
    categoryLabel: 'Furniture',
    subcategory: 'Sofas',
    description:
      'Sample living room sofa entry representing fabric, leatherette, and L-shaped sectional sofas available in our furniture gallery.',
    image: SHOWROOM_MEDIA.furniture,
    featured: true,
    isSample: true,
    specifications: [
      { label: 'Seating Type', value: '3-Seater / Sectional Options (Sample)' },
      { label: 'Upholstery', value: 'Woven Neutral Fabric (Sample)' },
      { label: 'Frame', value: 'Solid Wood Structure (Sample)' },
    ],
  },
  {
    id: 'fn-bed-01',
    name: 'Sample Storage Queen & King Platform Bed',
    brand: 'Furniture Manufacturer (Sample)',
    categoryId: 'furniture',
    categoryLabel: 'Furniture',
    subcategory: 'Beds',
    description:
      'Sample bedroom furniture entry covering upholstered and wooden queen/king beds with hydraulic or box storage options.',
    image: SHOWROOM_MEDIA.furniture,
    isSample: true,
    specifications: [
      { label: 'Sizes', value: 'Queen & King Options (Sample)' },
      { label: 'Storage', value: 'Box / Hydraulic Variants (Sample)' },
    ],
  },
  {
    id: 'fn-wardrobe-01',
    name: 'Sample Multi-Door Engineered & Solid Wood Wardrobe',
    brand: 'Furniture Manufacturer (Sample)',
    categoryId: 'furniture',
    categoryLabel: 'Furniture',
    subcategory: 'Wardrobes',
    description:
      'Sample wardrobe entry representing 2-door, 3-door, and sliding wardrobe configurations with hanging and shelf compartments.',
    image: SHOWROOM_MEDIA.furniture,
    isSample: true,
    specifications: [
      { label: 'Doors', value: '2-Door / 3-Door / Sliding (Sample)' },
      { label: 'Finish', value: 'Walnut & Matte Laminates (Sample)' },
    ],
  },
  {
    id: 'fn-table-01',
    name: 'Sample Solid Wood Coffee & Dining Table',
    brand: 'Furniture Manufacturer (Sample)',
    categoryId: 'furniture',
    categoryLabel: 'Furniture',
    subcategory: 'Tables',
    description:
      'Sample table entry covering center coffee tables, 4-to-6 seater dining tables, and compact study desks.',
    image: SHOWROOM_MEDIA.furniture,
    isSample: true,
  },
  {
    id: 'fn-chair-01',
    name: 'Sample Sculptural Accent & Dining Chair',
    brand: 'Furniture Manufacturer (Sample)',
    categoryId: 'furniture',
    categoryLabel: 'Furniture',
    subcategory: 'Chairs',
    description:
      'Sample seating entry showcasing lounge armchairs, upholstered dining chairs, and ergonomic home-office seating.',
    image: SHOWROOM_MEDIA.furniture,
    isSample: true,
  },
  {
    id: 'fn-other-01',
    name: 'Sample Media Console & Sideboard Unit',
    brand: 'Furniture Manufacturer (Sample)',
    categoryId: 'furniture',
    categoryLabel: 'Furniture',
    subcategory: 'Other Furniture Products',
    description:
      'Sample entry for TV media units, shoe racks, bookshelves, and bedside tables stocked in the showroom.',
    image: SHOWROOM_MEDIA.furniture,
    isSample: true,
  },

  // --- G. ELECTRONICS ---
  {
    id: 'el-tv-01',
    name: 'Sample 4K Smart LED Television & Soundbar',
    brand: 'Electronics Brand & Model Placeholder',
    categoryId: 'electronics',
    categoryLabel: 'Electronics',
    subcategory: 'Televisions & Audio',
    description:
      'Sample home entertainment product card demonstrating brand, model reference, and key technical specifications.',
    image: SHOWROOM_MEDIA.electronics,
    featured: true,
    isSample: true,
    specifications: [
      { label: 'Brand / Model', value: 'Specify Brand & Model Code Here' },
      { label: 'Screen Sizes', value: '43" / 55" / 65" Variants (Sample)' },
      { label: 'Resolution', value: '4K Ultra HD Smart LED (Sample)' },
      { label: 'Connectivity', value: 'HDMI, USB, Wi-Fi, Bluetooth' },
    ],
  },
  {
    id: 'el-app-01',
    name: 'Sample Inverter Home Appliance Unit',
    brand: 'Appliance Brand & Model Placeholder',
    categoryId: 'electronics',
    categoryLabel: 'Electronics',
    subcategory: 'Home Appliances',
    description:
      'Sample showroom entry for home appliances such as refrigerators, washing machines, and air conditioners with model specs.',
    image: SHOWROOM_MEDIA.electronics,
    isSample: true,
    specifications: [
      { label: 'Brand / Model', value: 'Specify Manufacturer & Model No.' },
      { label: 'Energy Rating', value: 'Manufacturer Rating Listed In-Store' },
      { label: 'Warranty', value: 'Standard Manufacturer Terms Apply' },
    ],
  },
  {
    id: 'el-smart-01',
    name: 'Sample Wireless Home Speaker & Smart Audio',
    brand: 'Audio Brand & Model Placeholder',
    categoryId: 'electronics',
    categoryLabel: 'Electronics',
    subcategory: 'Smart & Personal Electronics',
    description:
      'Sample entry for Bluetooth speakers, home audio systems, and everyday personal electronics.',
    image: SHOWROOM_MEDIA.electronics,
    featured: true,
    isSample: true,
    specifications: [
      { label: 'Brand / Model', value: 'Specify Brand & Model Code Here' },
      { label: 'Connectivity', value: 'Bluetooth / AUX / Wi-Fi (Sample)' },
      { label: 'Power', value: 'AC Mains / Rechargeable (Sample)' },
    ],
  },
];
