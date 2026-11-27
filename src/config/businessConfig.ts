export interface BusinessConfig {
  businessName: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  cityStatePostal: string;
  mapQuery: string;
  businessHours: {
    weekdays: string;
    sunday: string;
  };
}

/**
 * CENTRAL BUSINESS CONFIGURATION
 * -------------------------------------------------------------------------
 * Single source of truth for Sachin Jeans & Furniture contact information.
 * Verified from shop signboard:
 *   - Phone & WhatsApp: 6268057508 (+91 62680 57508)
 *   - Address: Gol Bazar, Devarhat (गोल बाजार, देवरहट)
 *
 * To edit without modifying TypeScript code:
 *   1. Edit `public/business-config.json` directly, OR
 *   2. Click "Adjust Contact, WhatsApp & Address" on the website and use
 *      "Download business-config.json" to save and replace `public/business-config.json`.
 */
export const DEFAULT_BUSINESS_CONFIG: BusinessConfig = {
  businessName: 'Sachin Jeans & Furniture',
  tagline: 'Fashion · Comfort · Better Living',
  phoneDisplay: '+91 62680 57508',
  phoneHref: '+916268057508',
  whatsappNumber: '916268057508',
  email: '',
  addressLine1: 'Gol Bazar, Devarhat',
  addressLine2: 'गोल बाजार, देवरहट',
  cityStatePostal: '',
  mapQuery: 'Gol Bazar, Devarhat',
  businessHours: {
    weekdays: '',
    sunday: '',
  },
};

export const STORE_CONFIG_STORAGE_KEY = 'sjf_adjustable_store_config_v3';

export interface EditableBusinessFields {
  businessName: string;
  tagline: string;
  phoneDisplay: string;
  whatsappNumber: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  cityStatePostal: string;
  mapQuery: string;
  weekdaysHours: string;
  sundayHours: string;
}

export function sanitizeDialablePhone(raw: string): string {
  const cleaned = raw.replace(/[^\d+]/g, '');
  return cleaned || DEFAULT_BUSINESS_CONFIG.phoneHref;
}

export function hasConfiguredEmail(email?: string | null): boolean {
  if (!email) return false;
  const trimmed = email.trim().toLowerCase();
  if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
    return false;
  }
  if (trimmed.endsWith('.example') || trimmed.includes('@example.')) {
    return false;
  }
  return true;
}

export function hasConfiguredHours(config: BusinessConfig): boolean {
  return Boolean(
    config.businessHours.weekdays.trim() || config.businessHours.sunday.trim()
  );
}

export function mergeBusinessConfig(
  base: BusinessConfig,
  overrides?: Partial<EditableBusinessFields> | null
): BusinessConfig {
  if (!overrides) return base;

  const businessName = overrides.businessName?.trim() || base.businessName;
  const tagline = overrides.tagline?.trim() || base.tagline;
  const phoneDisplay = overrides.phoneDisplay?.trim() || base.phoneDisplay;
  const whatsappNumber = overrides.whatsappNumber?.trim() || base.whatsappNumber;
  const addressLine1 = overrides.addressLine1?.trim() || base.addressLine1;
  const addressLine2 =
    overrides.addressLine2 !== undefined ? overrides.addressLine2.trim() : base.addressLine2;
  const cityStatePostal =
    overrides.cityStatePostal !== undefined
      ? overrides.cityStatePostal.trim()
      : base.cityStatePostal;
  const mapQuery =
    overrides.mapQuery?.trim() ||
    [addressLine1, cityStatePostal].filter(Boolean).join(', ') ||
    base.mapQuery;
  const rawEmail = overrides.email !== undefined ? overrides.email.trim() : base.email;
  const email = hasConfiguredEmail(rawEmail) ? rawEmail : '';
  const weekdays =
    overrides.weekdaysHours !== undefined
      ? overrides.weekdaysHours.trim()
      : base.businessHours.weekdays;
  const sunday =
    overrides.sundayHours !== undefined
      ? overrides.sundayHours.trim()
      : base.businessHours.sunday;

  return {
    ...base,
    businessName,
    tagline,
    phoneDisplay,
    phoneHref: sanitizeDialablePhone(phoneDisplay),
    whatsappNumber,
    email,
    addressLine1,
    addressLine2,
    cityStatePostal,
    mapQuery,
    businessHours: {
      weekdays,
      sunday,
    },
  };
}

export function toEditableBusinessFields(config: BusinessConfig): EditableBusinessFields {
  return {
    businessName: config.businessName,
    tagline: config.tagline,
    phoneDisplay: config.phoneDisplay,
    whatsappNumber: config.whatsappNumber,
    email: config.email,
    addressLine1: config.addressLine1,
    addressLine2: config.addressLine2,
    cityStatePostal: config.cityStatePostal,
    mapQuery: config.mapQuery,
    weekdaysHours: config.businessHours.weekdays,
    sundayHours: config.businessHours.sunday,
  };
}

export function formatFullAddress(config: BusinessConfig): string {
  return [config.addressLine1, config.addressLine2, config.cityStatePostal]
    .filter((part) => part && part.trim().length > 0)
    .join(', ');
}
