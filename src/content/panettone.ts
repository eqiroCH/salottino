// Panettone-Sortiment für die Reservierung per WhatsApp.
// TODO (Eva): Sorten, Gewichte, Preise und Fotos bestätigen bzw. ersetzen.
// Ein Foto einfach unter /public/images/panettone/ ablegen und bei `image` eintragen.

export const WHATSAPP_NUMBER = '41793745427';

export interface PanettoneOption {
  id: string;
  name: string;
  weight: string;
  price: string;
  description: { de: string; it: string };
  image?: string;
  /** Farbe der Illustration, solange kein Foto da ist */
  tint: string;
}

export const panettoneOptions: PanettoneOption[] = [
  {
    id: 'classico',
    name: 'Panettone Classico',
    weight: '1 kg',
    price: 'CHF 29',
    description: {
      de: 'Das Original aus Mailand – mit Rosinen und kandierten Orangen, luftig und lange gereift.',
      it: "L'originale milanese – con uvetta e canditi d'arancia, soffice e a lunga lievitazione.",
    },
    tint: '#C8892E',
  },
  {
    id: 'pistacchio',
    name: 'Panettone al Pistacchio',
    weight: '750 g',
    price: 'CHF 34',
    description: {
      de: 'Gefüllt mit cremiger Pistaziencreme und mit weisser Schokolade glasiert.',
      it: 'Farcito con crema al pistacchio e glassato al cioccolato bianco.',
    },
    tint: '#8A9A3B',
  },
  {
    id: 'cioccolato',
    name: 'Panettone al Cioccolato',
    weight: '750 g',
    price: 'CHF 32',
    description: {
      de: 'Ohne Rosinen, dafür mit reichlich dunklen Schokoladenstückchen.',
      it: 'Senza canditi, con abbondanti gocce di cioccolato fondente.',
    },
    tint: '#6B3A1E',
  },
  {
    id: 'mini',
    name: 'Mini Panettone',
    weight: '100 g',
    price: 'CHF 6',
    description: {
      de: 'Die kleine Aufmerksamkeit – ideal fürs Team, als Tischgeschenk oder zum Probieren.',
      it: 'Il piccolo pensiero – ideale per colleghi, come segnaposto o per assaggiare.',
    },
    tint: '#D9A441',
  },
];

/** Hinweis zur Abholung, erscheint auf der Seite und in der Nachricht */
export const panettonePickup = {
  de: 'Abholung im Laden in Horgen – solange Vorrat.',
  it: 'Ritiro in negozio a Horgen – fino a esaurimento scorte.',
};
