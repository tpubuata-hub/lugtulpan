export type ColorFamily = 'red' | 'orange' | 'apricot' | 'yellow' | 'cream' | 'white' | 'pink' | 'purple' | 'black' | 'bicolor' | 'unconfirmed';

/** Set per variety by the company. Nothing is claimed as "available" by default. */
export type Availability = 'available' | 'limited' | 'preorder' | 'unavailable' | 'to-confirm';

export interface Variety {
  /** Catalogue number (order in the atlas) */
  no: number;
  slug: string;
  name: string;
  colorFamily: ColorFamily;
  /** Short factual colour description; null = to be completed by the administrator */
  color: string | null;
  /** Horticultural group (flower type), e.g. "Darwin Hybrid"; null = unverified */
  type: string | null;
  description: string | null;
  availability: Availability;
  /** Path to a GLB model in /public; null when no 3D model exists → no "3D View" switch is shown */
  model3D: string | null;
  /** Where the botanical facts were verified */
  factSource?: string;
  /** Alternative spellings from the supplier spreadsheet. */
  aliases?: string[];
  /** Link to a reference photo at its source, when local reuse is not licensed. */
  photoPage?: string;
  /** Original photo-style illustration, not an image of the actual cultivar. */
  illustration?: string;
  /** Identity or other details that need confirmation. */
  note?: string;
  /** Shown on the homepage preview */
  featured?: boolean;
}

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  available: 'В наличии',
  limited: 'Ограниченно',
  preorder: 'Предзаказ',
  unavailable: 'Не в этом сезоне',
  'to-confirm': 'Наличие по запросу',
};

export const COLOR_SWATCH: Record<ColorFamily, { label: string; swatch: string }> = {
  red: { label: 'Красный', swatch: '#c22a2a' },
  orange: { label: 'Оранжевый', swatch: '#e2662a' },
  apricot: { label: 'Абрикосовый', swatch: '#efa77a' },
  yellow: { label: 'Жёлтый', swatch: '#f0c93a' },
  cream: { label: 'Кремовый', swatch: '#f1e6c8' },
  white: { label: 'Белый', swatch: '#fbfaf6' },
  pink: { label: 'Розовый', swatch: '#e88fae' },
  purple: { label: 'Фиолетовый', swatch: '#7c3f8c' },
  black: { label: 'Тёмно-бордовый', swatch: '#3a1426' },
  bicolor: { label: 'Двухцветный', swatch: 'conic-gradient(#c22a2a 0 50%, #f0c93a 0 100%)' },
  unconfirmed: { label: 'Цвет уточняется', swatch: 'repeating-linear-gradient(45deg, #d9dcd3 0 3px, #f5f3ee 3px 6px)' },
};
