import { Metadata } from 'next';
import PanettoneReservation from '@/components/panettone/PanettoneReservation';
import { panettoneSeason } from '@/content/panettone';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const de = locale === 'de';
  const title = de ? 'Panettone vorbestellen | Salottino' : 'Prenota il Panettone | Salottino';
  const description = de
    ? 'Panettone von De Vivo, Tiri und Boella bei Salottino in Horgen. Jetzt per WhatsApp vorbestellen und im Laden abholen.'
    : 'Panettone De Vivo, Tiri e Boella da Salottino a Horgen. Prenota su WhatsApp e ritira in negozio.';
  return { title, description, openGraph: { title, description } };
}

export default async function PanettonePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const de = locale === 'de';

  const steps = de
    ? [
        ['Auswählen', 'Marke, Sorte und Anzahl wählen.'],
        ['WhatsApp senden', 'Die Nachricht ist schon vorbereitet.'],
        ['Abholen', 'Eva bestätigt – Abholung im Laden.'],
      ]
    : [
        ['Scegliere', 'Scelga marca, gusto e quantità.'],
        ['Inviare su WhatsApp', 'Il messaggio è già pronto.'],
        ['Ritirare', 'Eva conferma – ritiro in negozio.'],
      ];

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative pt-28 pb-12 md:pt-36 md:pb-16 bg-primary text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '22px 22px' }} />
        <div className="container px-6 relative">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-accent text-xs md:text-sm font-medium tracking-[0.3em] uppercase mb-4">
              {de
                ? `Natale ${panettoneSeason.year} · Vorbestellung bis ${panettoneSeason.deadline.de}`
                : `Natale ${panettoneSeason.year} · Prenotazioni fino a ${panettoneSeason.deadline.it}`}
            </p>
            <h1 className="font-display text-5xl md:text-7xl mb-6 leading-tight">
              Panettone
            </h1>
            <p className="text-base md:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto font-light">
              {de
                ? 'Die schönsten Panettoni von De Vivo, Tiri und Boella – direkt aus italienischen Pasticcerie. Sichern Sie sich Ihren Panettone rechtzeitig.'
                : 'I migliori panettoni di De Vivo, Tiri e Boella – direttamente da pasticcerie italiane. Prenoti il suo panettone in tempo.'}
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-cream border-b border-border/50">
        <div className="container px-6 py-6 md:py-8">
          <ol className="grid grid-cols-3 gap-3 md:gap-8 max-w-4xl mx-auto">
            {steps.map(([title, text], i) => (
              <li key={title} className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4 text-center md:text-left">
                <span className="font-display text-2xl md:text-4xl text-accent leading-none">{i + 1}</span>
                <div>
                  <p className="font-medium text-primary text-xs md:text-base">{title}</p>
                  <p className="text-muted-foreground text-xs md:text-sm hidden md:block">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reservation */}
      <section className="py-10 md:py-16 bg-white">
        <div className="container px-4 md:px-6">
          <PanettoneReservation locale={locale} />
        </div>
      </section>
    </div>
  );
}
