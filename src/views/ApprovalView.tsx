import { useMemo, useState } from 'react';
import {
  HERO_ACTIVATION_URL,
  computeQuoteTotals,
  formatMoney,
  type AppView,
  type Currency,
  type PlacedModule,
  type ProductionNote,
  type QuoteStatus,
} from '../data/activations';
import { ResilientImage } from '../components/ResilientImage';
import { CurrencyToggle } from '../components/CurrencyToggle';

interface ApprovalViewProps {
  placed: PlacedModule[];
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  quoteStatus: QuoteStatus;
  onApproveQuote: () => void;
  notes: ProductionNote[];
  onAddNote: (text: string) => void;
  onNavigate: (view: AppView) => void;
}

export function ApprovalView({
  placed,
  currency,
  onCurrencyChange,
  quoteStatus,
  onApproveQuote,
  notes,
  onAddNote,
  onNavigate,
}: ApprovalViewProps) {
  const [previewMode, setPreviewMode] = useState<'render' | 'plano'>('render');
  const [noteInput, setNoteInput] = useState('');

  const { subtotal, logistics, total } = useMemo(() => computeQuoteTotals(placed), [placed]);
  const isApproved = quoteStatus === 'approved';

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    onAddNote(trimmed);
    setNoteInput('');
  };

  const handleExport = () => {
    const summary = {
      folio: 'COT-2026-084',
      proyecto: 'Fest Bebidas 2026',
      fechaEvento: '14 Nov 2026',
      sede: 'Foro Sol',
      estado: isApproved ? 'Aprobado' : 'En revisión',
      moneda: currency,
      modulos: placed.map((m) => ({
        codigo: m.code,
        nombre: m.name,
        agencia: m.agency,
        medidas: m.dims,
        tarifa: formatMoney(m.price, currency, true),
      })),
      subtotal: formatMoney(subtotal, currency, true),
      montajeLogistica: formatMoney(logistics, currency, true),
      total: formatMoney(total, currency, true),
    };
    const blob = new Blob([JSON.stringify(summary, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cotizacion-COT-2026-084.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-lg py-gutter-md md:py-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
      {/* 4-Stage Approval Timeline */}
      <section className="border border-outline-variant bg-surface-container-low rounded p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div>
            <span className="font-label text-label-sm text-primary uppercase">
              FLUJO CLIENTE ↔ AGENCIA
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase">
              Fest Bebidas 2026 — Revisión y aprobación
            </h1>
          </div>
          <span className="font-label text-label-sm md:text-label-md text-on-surface-variant tabular-nums">
            Evento: 14 Nov 2026 • Foro Sol
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-outline-variant bg-surface-container-lowest divide-y sm:divide-y-0 sm:divide-x divide-outline-variant">
          <div className="p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-success uppercase">
              01 • COMPLETADO
            </span>
            <span className="font-title text-title-md text-on-surface">
              Armado en plano 2D/3D
            </span>
          </div>
          <div className="p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-success uppercase">
              02 • COMPLETADO
            </span>
            <span className="font-title text-title-md text-on-surface">Cotización enviada</span>
          </div>
          <div
            className={`p-gutter-md flex flex-col gap-gutter-xs ${
              isApproved ? '' : 'bg-primary-container'
            }`}
          >
            <span
              className={`font-label text-label-sm uppercase ${
                isApproved ? 'text-success' : 'text-on-primary-container'
              }`}
            >
              {isApproved ? '03 • COMPLETADO' : '03 • PASO ACTUAL'}
            </span>
            <span className="font-title text-title-md text-on-surface">
              Validación técnica agencia
            </span>
          </div>
          <div
            className={`p-gutter-md flex flex-col gap-gutter-xs ${
              isApproved ? 'bg-primary-container' : ''
            }`}
          >
            <span
              className={`font-label text-label-sm uppercase ${
                isApproved ? 'text-success' : 'text-on-surface-variant'
              }`}
            >
              {isApproved ? '04 • CONFIRMADO' : '04 • PENDIENTE'}
            </span>
            <span
              className={`font-title text-title-md ${
                isApproved ? 'text-on-surface' : 'text-on-surface-variant'
              }`}
            >
              Orden de producción
            </span>
          </div>
        </div>
      </section>

      {/* Main 2-Column Split */}
      <div className="grid grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
        <section className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-lg">
          {/* Snapshot Preview */}
          <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-md">
                <h2 className="font-headline text-headline-md text-on-surface uppercase">
                  Captura aprobada 2D / 3D
                </h2>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  10.0M × 8.0M • {placed.length}{' '}
                  {placed.length === 1 ? 'MÓDULO' : 'MÓDULOS'}
                </span>
              </div>

              <div className="inline-flex border border-outline-variant rounded-sm overflow-hidden no-print">
                <button
                  type="button"
                  onClick={() => setPreviewMode('render')}
                  className={`px-gutter-sm py-gutter-xs font-label text-label-sm uppercase ${
                    previewMode === 'render'
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Render 3D
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('plano')}
                  className={`px-gutter-sm py-gutter-xs font-label text-label-sm uppercase ${
                    previewMode === 'plano'
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Plano 2D
                </button>
              </div>
            </div>

            {previewMode === 'render' ? (
              <ResilientImage
                src={HERO_ACTIVATION_URL}
                alt="Previsualización 3D de la activación"
                className="w-full h-64 object-cover rounded-sm border border-outline-variant"
                fallbackLabel="PREVISUALIZACIÓN 3D"
              />
            ) : (
              <div className="w-full h-64 bg-surface-container-lowest drafting-grid border border-primary rounded-sm relative overflow-hidden">
                {placed.map((item) => {
                  const widthPct = item.rot % 180 === 0 ? item.w : item.h;
                  const heightPct = item.rot % 180 === 0 ? item.h : item.w;
                  return (
                    <div
                      key={item.instanceId}
                      style={{
                        left: `${item.x}%`,
                        top: `${item.y}%`,
                        width: `${widthPct}%`,
                        height: `${heightPct}%`,
                      }}
                      className="absolute bg-surface-container-high border border-primary p-1.5 flex flex-col justify-between"
                    >
                      <span className="font-label text-label-sm text-primary uppercase truncate">
                        {item.code}
                      </span>
                      <span className="font-body text-body-sm text-on-surface truncate leading-tight">
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Itemized Breakdown Table */}
          <div className="w-full overflow-x-auto bg-surface-container-lowest border border-outline-variant rounded">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container border-b border-outline-variant">
                <tr>
                  <th scope="col" className="px-gutter-md py-gutter-sm">
                    <span className="font-label text-label-md text-on-surface-variant uppercase">
                      Módulo
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm">
                    <span className="font-label text-label-md text-on-surface-variant uppercase">
                      Agencia
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm">
                    <span className="font-label text-label-md text-on-surface-variant uppercase">
                      Medidas
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm text-right">
                    <span className="font-label text-label-md text-on-surface-variant uppercase">
                      Subtotal
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {placed.map((item) => (
                  <tr key={item.instanceId}>
                    <td className="px-gutter-md py-gutter-md font-body text-body-md text-on-surface">
                      {item.name}
                    </td>
                    <td className="px-gutter-md py-gutter-md font-body text-body-sm text-on-surface-variant">
                      {item.agency}
                    </td>
                    <td className="px-gutter-md py-gutter-md font-label text-label-md text-on-surface-variant tabular-nums">
                      {item.dims}
                    </td>
                    <td className="px-gutter-md py-gutter-md text-right font-label text-label-lg text-on-surface tabular-nums whitespace-nowrap">
                      {formatMoney(item.price, currency, true)}
                    </td>
                  </tr>
                ))}
                {placed.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-gutter-md py-gutter-lg text-center font-body text-body-sm text-on-surface-variant"
                    >
                      No hay módulos añadidos al plano todavía.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right: Summary, Notes & Approval CTA */}
        <aside className="col-span-12 lg:col-span-4 bg-surface-container-low border border-outline-variant rounded p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-lg">
          <div className="border-b border-outline-variant pb-gutter-md flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-primary uppercase">
                RESUMEN FINANCIERO
              </span>
              <CurrencyToggle currency={currency} onChange={onCurrencyChange} />
            </div>
            <div className="flex justify-between pt-gutter-sm">
              <span className="font-body text-body-sm text-on-surface-variant">Módulos</span>
              <span className="font-label text-label-md text-on-surface tabular-nums">
                {formatMoney(subtotal, currency, true)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-body text-body-sm text-on-surface-variant">
                Montaje y logística (12%)
              </span>
              <span className="font-label text-label-md text-on-surface tabular-nums">
                {formatMoney(logistics, currency, true)}
              </span>
            </div>
            <div className="flex justify-between items-baseline border-t border-outline-variant pt-gutter-sm mt-gutter-xs">
              <span className="font-headline text-headline-md text-on-surface uppercase">
                Total final
              </span>
              <span className="font-headline text-headline-lg text-primary tabular-nums">
                {formatMoney(total, currency)}
              </span>
            </div>
          </div>

          {/* Client-Agency Notes */}
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-on-surface uppercase">
              Notas de producción
            </span>
            <div className="flex flex-col gap-gutter-xs max-h-48 overflow-y-auto">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="bg-surface-container border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs"
                >
                  <span className="font-label text-label-sm text-primary uppercase">
                    {note.author} • {note.time}
                  </span>
                  <p className="font-body text-body-sm text-on-surface-variant">{note.text}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleNoteSubmit} className="flex gap-gutter-xs no-print">
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Añadir nota técnica..."
                className="flex-1 min-w-0 bg-surface-container-lowest border border-outline rounded px-gutter-sm py-gutter-xs font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
              <button
                type="submit"
                className="px-gutter-md py-gutter-xs bg-surface-container-high border border-outline rounded font-label text-label-sm text-on-surface uppercase hover:border-primary whitespace-nowrap"
              >
                Enviar
              </button>
            </form>
          </div>

          <div className="flex flex-col gap-gutter-sm no-print">
            <button
              type="button"
              disabled={isApproved}
              onClick={onApproveQuote}
              className={`w-full py-gutter-sm px-gutter-lg bg-primary text-on-primary rounded font-label text-label-lg uppercase transition-opacity duration-state-change whitespace-nowrap ${
                isApproved ? 'opacity-60 cursor-not-allowed' : 'hover:opacity-90'
              }`}
            >
              {isApproved ? 'Orden confirmada' : 'Aprobar y confirmar montaje'}
            </button>

            <div className="grid grid-cols-2 gap-gutter-xs">
              <button
                type="button"
                onClick={handleExport}
                className="py-gutter-sm px-gutter-md bg-surface-container-high text-on-surface border border-outline rounded font-label text-label-sm uppercase hover:border-primary transition-colors whitespace-nowrap"
              >
                Exportar JSON
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="py-gutter-sm px-gutter-md bg-surface-container-high text-on-surface border border-outline rounded font-label text-label-sm uppercase hover:border-primary transition-colors whitespace-nowrap"
              >
                Imprimir PDF
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('configurator')}
              className="w-full text-center py-gutter-sm px-gutter-lg bg-surface-container-high text-on-surface border border-outline rounded font-label text-label-lg uppercase hover:border-primary transition-colors duration-state-change whitespace-nowrap"
            >
              Volver al plano 2D/3D
            </button>
          </div>
        </aside>
      </div>
    </main>
  );
}
