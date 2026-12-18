// Panettone-Vorbestellung per WhatsApp.
// ─────────────────────────────────────────────────────────────────────
// Hier alles anpassen: Saison, Frist, Marken, Sorten, Preise, Fotos.
// Fotos unter /public/images/panettone/ ablegen und bei `image` eintragen.
// ─────────────────────────────────────────────────────────────────────

export const WHATSAPP_NUMBER = '41793745427';

export const panettoneSeason = {
  /** Panettone-Hinweis auf der Startseite und im Menü anzeigen */
  active: true,
  year: 2027,
  deadline: { de: 'Ende Oktober', it: 'fine ottobre' },
};

export interface PanettoneVariant {
  id: string;
  name: { de: string; it: string };
  weight?: string;
  /** leer lassen = "Preis auf Anfrage" */
  price?: string;
}

export interface PanettoneBrand {
  id: string;
  name: string;
  origin: { de: string; it: string };
  description: { de: string; it: string };
  image?: string;
  /** Farben der Platzhalter-Illustration (Teig / Banderole) */
  tint: string;
  band: string;
  variants: PanettoneVariant[];
}

export const panettoneBrands: PanettoneBrand[] = [
  {
    id: 'devivo',
    name: 'De Vivo',
    origin: { de: 'Pasticceria in Pompei · seit 1955', it: 'Pasticceria in Pompei · dal 1955' },
    description: {
      de: 'Klassisch oder mit feiner Creme gefüllt – die grosse Sortenvielfalt aus Kampanien.',
      it: 'Classico o farcito con crema – la grande varietà dalla Campania.',
    },
    tint: '#C8892E',
    band: '#C9A24A',
    variants: [
      { id: 'devivo-tradizionale', name: { de: 'Tradizionale', it: 'Tradizionale' }, weight: '1 kg' },
      { id: 'devivo-cioccolato', name: { de: 'Cioccolato', it: 'Cioccolato' }, weight: '1 kg' },
      { id: 'devivo-albicocche', name: { de: 'Aprikose & Mandeln', it: 'Albicocche & Mandorle' }, weight: '1 kg' },
      { id: 'devivo-frutti', name: { de: 'Frutti di Bosco (Creme)', it: 'Frutti di Bosco (crema)' }, weight: '1,3 kg' },
      { id: 'devivo-chocorhum', name: { de: 'Chocorhum (Creme)', it: 'Chocorhum (crema)' }, weight: '1,3 kg' },
      { id: 'devivo-limone', name: { de: 'Delizia al Limone (Creme)', it: 'Delizia al Limone (crema)' }, weight: '1,3 kg' },
    ],
  },
  {
    id: 'tiri',
    name: 'Tiri',
    origin: { de: 'Basilikata · seit 1957', it: 'Basilicata · dal 1957' },
    description: {
      de: '«L’originale con 3 fasi d’impasto» – dreifach geführter Teig, besonders luftig.',
      it: '«L’originale con 3 fasi d’impasto» – tre impasti, sofficità unica.',
    },
    tint: '#D29A3A',
    band: '#1F3FA8',
    variants: [
      { id: 'tiri-classico', name: { de: 'Classico', it: 'Classico' } },
      { id: 'tiri-gusti', name: { de: 'Andere Sorte (bitte in Bemerkung)', it: 'Altro gusto (indicare nella nota)' } },
    ],
  },
  {
    id: 'boella',
    name: 'Boella',
    origin: { de: 'Pasticceri a Torino · seit 1939', it: 'Pasticceri a Torino · dal 1939' },
    description: {
      de: 'Turiner Konditorkunst – Panettone mit cremiger Füllung.',
      it: 'Arte pasticcera torinese – panettone con crema.',
    },
    tint: '#C8892E',
    band: '#5BB8E8',
    variants: [
      { id: 'boella-crema', name: { de: 'Con Crema Pasticcera', it: 'Con Crema Pasticcera' } },
      { id: 'boella-altre', name: { de: 'Andere Creme (bitte in Bemerkung)', it: 'Altra crema (indicare nella nota)' } },
    ],
  },
];

export const allVariants = panettoneBrands.flatMap((b) =>
  b.variants.map((v) => ({ ...v, brand: b.name }))
);
