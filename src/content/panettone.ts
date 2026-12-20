// Panettone-Vorbestellung per WhatsApp.
// ─────────────────────────────────────────────────────────────────────
// Hier alles anpassen: Saison, Frist, Marken, Sorten.
// ─────────────────────────────────────────────────────────────────────

export const WHATSAPP_NUMBER = '41793745427';

/**
 * Adresse der Google-Tabelle (Apps-Script-Web-App, endet auf /exec).
 * Leer lassen = es wird nichts mitgeschrieben, die Seite funktioniert trotzdem.
 * Einrichtung: siehe tools/panettone-tabelle/ANLEITUNG.md
 */
export const ORDER_SHEET_URL =
  'https://script.google.com/macros/s/AKfycbx8-i4yp6fmzI8zDxU3mTCl_8iOGMn3MO8ziRceZJKuF6u3-JzMVXHhjEOq43a6E1cR/exec';

/** Kurze Bestellnummer wie "P-7KQ4" (ohne verwechselbare Zeichen wie 0/O, 1/I) */
export function newOrderId() {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let id = '';
  for (let i = 0; i < 4; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return `P-${id}`;
}

export const panettoneSeason = {
  /** Panettone-Hinweis auf der Startseite und im Menü anzeigen */
  active: true,
  year: 2027,
  deadline: { de: 'Ende Oktober', it: 'fine ottobre' },
};

export interface PanettoneVariant {
  id: string;
  name: { de: string; it: string };
}

export interface PanettoneBrand {
  id: string;
  name: string;
  /** optional: Foto unter /public/images/panettone/ */
  image?: string;
  /** Farben der Illustration (Teig / Banderole) */
  tint: string;
  band: string;
  variants: PanettoneVariant[];
}

export const panettoneBrands: PanettoneBrand[] = [
  {
    id: 'devivo',
    name: 'De Vivo',
    tint: '#C8892E',
    band: '#C9A24A',
    variants: [
      { id: 'devivo-klassisch', name: { de: 'Klassisch', it: 'Classico' } },
      { id: 'devivo-creme', name: { de: 'Mit Creme', it: 'Con crema' } },
    ],
  },
  {
    id: 'tiri',
    name: 'Tiri',
    tint: '#D29A3A',
    band: '#1F3FA8',
    variants: [
      { id: 'tiri-klassisch', name: { de: 'Klassisch', it: 'Classico' } },
      { id: 'tiri-andere', name: { de: 'Andere Geschmacksrichtung', it: 'Altro gusto' } },
    ],
  },
  {
    id: 'boella',
    name: 'Boella',
    tint: '#C8892E',
    band: '#5BB8E8',
    variants: [{ id: 'boella-creme', name: { de: 'Mit Creme', it: 'Con crema' } }],
  },
];

export const allVariants = panettoneBrands.flatMap((b) =>
  b.variants.map((v) => ({ ...v, brand: b.name }))
);
