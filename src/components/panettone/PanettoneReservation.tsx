'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Minus, Plus } from 'lucide-react';
import { panettoneOptions, panettonePickup, WHATSAPP_NUMBER } from '@/content/panettone';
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
  const [pickup, setPickup] = useState('');

  const selected = useMemo(
    () => panettoneOptions.filter((p) => (qty[p.id] ?? 0) > 0),
    [qty]
  );
  const total = selected.reduce((n, p) => n + qty[p.id], 0);

  const change = (id: string, delta: number) =>
    setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(50, (q[id] ?? 0) + delta)) }));

  function reserve() {
    const lines = selected.map((p) => `• ${qty[p.id]}× ${p.name} (${p.weight})`).join('\n');
    const date = pickup
      ? new Date(pickup).toLocaleDateString(de ? 'de-CH' : 'it-CH', { weekday: 'short', day: 'numeric', month: 'long' })
      : de ? 'noch offen' : 'da definire';
    const message = de
      ? `Hallo Eva 🎄\n\nIch möchte gerne Panettone reservieren:\n\n${lines}\n\n*Name:* ${name || '-'}\n*Abholung:* ${date}\n\nVielen Dank!`
      : `Ciao Eva 🎄\n\nVorrei prenotare dei panettoni:\n\n${lines}\n\n*Nome:* ${name || '-'}\n*Ritiro:* ${date}\n\nGrazie mille!`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  }

  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-8 lg:gap-12 items-start">
      {/* Sorten */}
      <div className="grid grid-cols-2 gap-3 md:gap-6">
        {panettoneOptions.map((p) => {
          const n = qty[p.id] ?? 0;
          return (
            <div
              key={p.id}
              className={cn(
                'card-elegant overflow-hidden flex flex-col',
                n > 0 && 'border-accent shadow-lg'
              )}
            >
              <div className="aspect-square relative bg-cream flex items-center justify-center">
                {p.image ? (
                  <Image src={p.image} alt={p.name} fill className="object-cover" />
                ) : (
                  <PanettoneIllustration tint={p.tint} className="w-3/4 h-3/4" />
                )}
                <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-white/95 px-2 py-1 md:px-3 md:py-1.5">
                  <span className="text-xs md:text-sm font-medium text-primary">{p.weight}</span>
                </div>
                {n > 0 && (
                  <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-accent text-white text-xs md:text-sm font-semibold w-7 h-7 md:w-9 md:h-9 rounded-full flex items-center justify-center">
                    {n}
                  </div>
                )}
              </div>

              <div className="p-3 md:p-6 flex flex-col flex-1">
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-0.5 mb-2 md:mb-3">
                  <h3 className="font-display text-base md:text-2xl text-primary leading-tight">{p.name}</h3>
                  <span className="text-accent font-semibold text-xs md:text-sm whitespace-nowrap">{p.price}</span>
                </div>
                <p className="text-muted-foreground text-xs md:text-sm leading-relaxed mb-3 md:mb-5 hidden sm:block flex-1">
                  {de ? p.description.de : p.description.it}
                </p>

                <div className="mt-auto flex items-center justify-between border border-border rounded-lg">
                  <button
                    type="button"
                    onClick={() => change(p.id, -1)}
                    disabled={n === 0}
                    className="p-2 md:p-3 text-primary disabled:opacity-30 hover:text-accent transition-colors"
                    aria-label={de ? 'Weniger' : 'Meno'}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-medium text-primary tabular-nums">{n}</span>
                  <button
                    type="button"
                    onClick={() => change(p.id, 1)}
                    className="p-2 md:p-3 text-primary hover:text-accent transition-colors"
                    aria-label={de ? 'Mehr' : 'Più'}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Zusammenfassung */}
      <aside className="lg:sticky lg:top-28 bg-white border border-border/60 p-5 md:p-8">
        <h3 className="font-display text-2xl text-primary mb-4">
          {de ? 'Ihre Reservierung' : 'La sua prenotazione'}
        </h3>

        {selected.length === 0 ? (
          <p className="text-sm text-muted-foreground mb-6">
            {de
              ? 'Wählen Sie mit + Ihre Panettoni aus.'
              : 'Scelga i suoi panettoni con +.'}
          </p>
        ) : (
          <ul className="text-sm text-foreground space-y-1.5 mb-6">
            {selected.map((p) => (
              <li key={p.id} className="flex justify-between gap-3">
                <span>{qty[p.id]}× {p.name}</span>
                <span className="text-muted-foreground whitespace-nowrap">{p.weight}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="space-y-3 mb-6">
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">{de ? 'Ihr Name' : 'Nome'}</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Max Muster"
              className="mt-1 w-full border border-input bg-background px-3 py-2 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              {de ? 'Gewünschte Abholung' : 'Ritiro desiderato'}
            </span>
            <input
              type="date"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
              className="mt-1 w-full border border-input bg-background px-3 py-2 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-accent/50"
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
          {de ? 'Per WhatsApp reservieren' : 'Prenota su WhatsApp'}
        </button>

        <p className="text-xs text-muted-foreground mt-4 leading-relaxed">
          {de ? panettonePickup.de : panettonePickup.it}{' '}
          {de
            ? 'Eva bestätigt Ihre Reservierung persönlich per WhatsApp. Bezahlt wird bei Abholung.'
            : 'Eva conferma personalmente la prenotazione su WhatsApp. Pagamento al ritiro.'}
        </p>
      </aside>
    </div>
  );
}
