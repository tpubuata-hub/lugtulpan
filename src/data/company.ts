/**
 * COMPANY DATA — single source of truth for every business fact on the site.
 *
 * Nothing here has been invented. Every `null` renders as a clearly marked
 * "to be provided" field in the UI. Fill these in and the site updates
 * everywhere (header, contacts, footer, mobile action bar, JSON-LD).
 */
export const isDemo = import.meta.env.MODE === 'demo';

export const company = {
  name: 'Луганский тюльпан',
  nameLatin: 'Lugansky Tulip',
  tagline: 'Собственное производство. Опт от 100 тюльпанов. Самовывоз.',
  statement: 'Современные технологии. Традиционный подход. Стабильное качество.',

  contacts: {
    /** E.164 format, e.g. "+7XXXXXXXXXX" */
    phone: isDemo ? '' : '+79591899252',
    additionalPhones: [] as string[],
    email: null as string | null,
    address: null as string | null,
    workingHours: null as string | null,
    /** Full URLs. Only links that are set are shown. */
    messengers: {
      telegram: isDemo ? null : 'https://t.me/luganskiy_tulpan',
      whatsapp: null as string | null,
      viber: null as string | null,
    },
    social: {
      instagram: null as string | null,
      vk: null as string | null,
      youtube: null as string | null,
    },
  },

  /** Only confirmed production facts. */
  facts: {
    greenhouseArea: null as string | null,      // e.g. "X ha under glass"
    annualVolume: null as string | null,        // e.g. "X million stems per season"
    seasonWindow: null as string | null,        // e.g. "December – May"
    yearsGrowing: null as string | null,
    minimumOrder: '100 тюльпанов',
    deliveryRegions: null as string | null,
    deliveryMethods: 'Только самовывоз',
    packagingFormats: null as string | null,
    paymentTerms: null as string | null,
  },
} as const;

export const hasPhone = () => Boolean(company.contacts.phone);
