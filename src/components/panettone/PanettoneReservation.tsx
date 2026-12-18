'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Minus, Plus } from 'lucide-react';
import { allVariants, panettoneBrands, panettoneSeason, WHATSAPP_NUMBER } from '@/content/panettone';
import PanettoneIllustration from './PanettoneIllustration';
import { cn } from '@/lib/utils';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export default function PanettoneReservation({ locale }: { locale: string }) {
  const de = locale === 'de';
  const [qty, setQty] = useState<Record<string, number>>({});
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');

  const selected = useMemo(() => allVariants.filter((v) => (qty[v.id] ?? 0) > 0), [qty]);
  const total = selected.reduce((n, v) => n + qty[v.id], 0);

  const change = (id: string, delta: number) =>
    setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(50, (q[id] ?? 0) + delta)) }));

  const label = (v: (typeof allVariants)[number]) =>
    `${v.brand} ${de ? v.name.de : v.name.it}${v.weight ? ` (${v.weight})` : ''}`;

  function reserve() {
    const lines = selected.map((v) => `• ${qty[v.id]}× ${label(v)}`).join('\n');
    const message = de
      ? `Hallo Eva 🎄\n\nIch möchte gerne Panettone für Weihnachten ${panettoneSeason.year} vorbestellen:\n\n${lines}\n\n*Name:* ${name || '-'}\n*Telefon:* ${phone || '-'}${note ? `\n*Bemerkung:* ${note}` : ''}\n\nVielen Dank!`
      : `Ciao Eva 🎄\n\nVorrei prenotare dei panettoni per Natale ${panettoneSeason.year}:\n\n${lines}\n\n*Nome:* ${name || '-'}\n*Telefono:* ${phone || '-'}${note ? `\n*Nota:* ${note}` : ''}\n\nGrazie mille!`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  }

  const inputCls =
    'mt-1 w-full border border-input bg-background px-3 py-2 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-accent/50';

  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-8 lg:gap-12 items-start">
      {/* Marken */}
      <div className="space-y-6 md:space-y-8">
        {panettoneBrands.map((b) => {
          const count = b.variants.reduce((n, v) => n + (qty[v.id] ?? 0), 0);
          return (
            <div
              key={b.id}
              className={cn('card-elegant overflow-hidden grid sm:grid-cols-[220px_1fr] md:grid-cols-[260px_1fr]', count > 0 && 'border-accent shadow-lg')}
            >
              <div className="relative bg-cream aspect-[16/9] sm:aspect-auto sm:min-h-full flex items-center justify-center">
                {b.image ? (
                  <Image src={b.image} alt={`Panettone ${b.name}`} fill className="object-cover" />
                ) : (
                  <PanettoneIllustration tint={b.tint} band={b.band} className="h-40 sm:h-48 w-auto" />
                )}
                {count > 0 && (
                  <div className="absolute top-3 left-3 bg-accent text-white text-sm font-semibold w-8 h-8 rounded-full flex items-center justify-center">
                    {count}
                  </div>
                )}
              </div>

              <div className="p-4 md:p-7">
                <p className="text-accent text-[11px] md:text-xs font-medium tracking-[0.2em] uppercase mb-1">
                  {de ? b.origin.de : b.origin.it}
                </p>
                <h3 className="font-display text-2xl md:text-3xl text-primary mb-2">{b.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{de ? b.description.de : b.description.it}</p>

                <ul className="divide-y divide-border/60 border-t border-border/60">
                  {b.variants.map((v) => {
                    const n = qty[v.id] ?? 0;
                    return (
                      <li key={v.id} className="flex items-center justify-between gap-3 py-2.5">
                        <div className="min-w-0">
                          <p className={cn('text-sm md:text-base', n > 0 ? 'text-primary font-medium' : 'text-foreground')}>
                            {de ? v.name.de : v.name.it}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {[v.weight, v.price ?? (de ? 'Preis auf Anfrage' : 'Prezzo su richiesta')].filter(Boolean).join(' · ')}
                          </p>
                        </div>
                        <div className="flex items-center shrink-0 border border-border rounded-lg">
                          <button
                            type="button"
                            onClick={() => change(v.id, -1)}
                            disabled={n === 0}
                            className="p-2 text-primary disabled:opacity-30 hover:text-accent transition-colors"
                            aria-label={de ? 'Weniger' : 'Meno'}
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-6 text-center font-medium text-primary tabular-nums">{n}</span>
                          <button
                            type="button"
                            onClick={() => change(v.id, 1)}
                            className="p-2 text-primary hover:text-accent transition-colors"
                            aria-label={de ? 'Mehr' : 'Più'}
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* Zusammenfassung */}
      <aside className="lg:sticky lg:top-28 bg-white border border-border/60 p-5 md:p-8">
        <h3 className="font-display text-2xl text-primary mb-4">{de ? 'Ihre Vorbestellung' : 'La sua prenotazione'}</h3>

        {selected.length === 0 ? (
          <p className="text-sm text-muted-foreground mb-6">
            {de ? 'Wählen Sie mit + Ihre Panettoni aus.' : 'Scelga i suoi panettoni con +.'}
          </p>
        ) : (
          <ul className="text-sm text-foreground space-y-1.5 mb-6">
            {selected.map((v) => (
              <li key={v.id}>
                {qty[v.id]}× {label(v)}
              </li>
            ))}
          </ul>
        )}

        <div className="space-y-3 mb-6">
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">{de ? 'Ihr Name' : 'Nome'}</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Max Muster" className={inputCls} />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">{de ? 'Telefon' : 'Telefono'}</span>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+41 79 ..." className={inputCls} />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              {de ? 'Bemerkung (optional)' : 'Nota (facoltativa)'}
            </span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={2}
              placeholder={de ? 'z.B. andere Sorte, Geschenkverpackung …' : 'es. altro gusto, confezione regalo …'}
              className={inputCls}
            />
          </label>
        </div>

        <button
          type="button"
          onClick={reserve}
          disabled={total === 0}
          className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 disabled:bg-muted disabled:text-muted-foreground disabled:cursor-not-allowed text-white px-6 py-3.5 font-medium rounded-lg transition-all"
        >
          <WhatsAppIcon className="w-5 h-5" />
          {de ? 'Per WhatsApp vorbestellen' : 'Prenota su WhatsApp'}
        </button>

        <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
          {de
            ? `Vorbestellung bis ${panettoneSeason.deadline.de}. Eva bestätigt Ihre Bestellung persönlich per WhatsApp – Abholung im Laden in Horgen, bezahlt wird bei Abholung.`
            : `Prenotazioni fino a ${panettoneSeason.deadline.it}. Eva conferma personalmente su WhatsApp – ritiro in negozio a Horgen, pagamento al ritiro.`}
        </p>
      </aside>
    </div>
  );
}
