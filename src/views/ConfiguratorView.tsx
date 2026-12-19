import { useMemo, useRef, useState } from 'react';
import {
  computeQuoteTotals,
  formatMoney,
  type ActivationModule,
  type AppView,
  type Currency,
  type PlacedModule,
} from '../data/activations';
import { ResilientImage } from '../components/ResilientImage';
import { CurrencyToggle } from '../components/CurrencyToggle';

interface ConfiguratorViewProps {
  modules: ActivationModule[];
  placed: PlacedModule[];
  selectedInstanceId: number | null;
  onSelectInstance: (id: number | null) => void;
  onAddModule: (mod: ActivationModule, x?: number, y?: number) => void;
  onMoveModule: (instanceId: number, x: number, y: number) => void;
  onRotateSelected: () => void;
  onDeleteSelected: () => void;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  onSaveDraft: () => void;
  onNavigate: (view: AppView) => void;
}

export function ConfiguratorView({
  modules,
  placed,
  selectedInstanceId,
  onSelectInstance,
  onAddModule,
  onMoveModule,
  onRotateSelected,
  onDeleteSelected,
  currency,
  onCurrencyChange,
  onSaveDraft,
  onNavigate,
}: ConfiguratorViewProps) {
  const [is3D, setIs3D] = useState(false);
  const [search, setSearch] = useState('');
  const [draftSaved, setDraftSaved] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef<{
    instanceId: number;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    stageW: number;
    stageH: number;
  } | null>(null);

  const filteredModules = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return modules;
    return modules.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.agency.toLowerCase().includes(q)
    );
  }, [modules, search]);

  const { subtotal, logistics, total } = useMemo(() => computeQuoteTotals(placed), [placed]);
  const selectedItem = placed.find((p) => p.instanceId === selectedInstanceId) ?? null;

  const handleBoxPointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    item: PlacedModule
  ) => {
    e.stopPropagation();
    onSelectInstance(item.instanceId);
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    draggingRef.current = {
      instanceId: item.instanceId,
      startX: e.clientX,
      startY: e.clientY,
      origX: item.x,
      origY: item.y,
      stageW: rect.width || 1,
      stageH: rect.height || 1,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleBoxPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = draggingRef.current;
    if (!drag) return;
    const dx = ((e.clientX - drag.startX) / drag.stageW) * 100;
    const dy = ((e.clientY - drag.startY) / drag.stageH) * 100;
    const nextX = Math.max(0, Math.min(82, Math.round((drag.origX + dx) / 2) * 2));
    const nextY = Math.max(0, Math.min(82, Math.round((drag.origY + dy) / 2) * 2));
    onMoveModule(drag.instanceId, nextX, nextY);
  };

  const handleBoxPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (draggingRef.current) {
      draggingRef.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleStageDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const moduleId = e.dataTransfer.getData('text/orange-module-id');
    const mod = modules.find((m) => m.id === moduleId);
    if (!mod || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.max(
      0,
      Math.min(72, Math.round((((e.clientX - rect.left) / rect.width) * 100) / 2) * 2)
    );
    const y = Math.max(
      0,
      Math.min(72, Math.round((((e.clientY - rect.top) / rect.height) * 100) / 2) * 2)
    );
    onAddModule(mod, x, y);
  };

  const handleSave = () => {
    onSaveDraft();
    setDraftSaved(true);
    window.setTimeout(() => setDraftSaved(false), 2200);
  };

  const countLabel = `${placed.length} ${placed.length === 1 ? 'MÓDULO' : 'MÓDULOS'}`;

  return (
    <main className="flex-1 grid grid-cols-12 items-stretch pb-24 lg:pb-0">
      {/* DESKTOP Left Zone: Draggable Module Library (3 cols) */}
      <aside className="hidden lg:flex lg:col-span-3 bg-surface-container-low border-r border-outline-variant p-gutter-lg flex-col gap-gutter-md lg:max-h-[calc(100vh-4rem)] lg:sticky lg:top-16 overflow-y-auto">
        <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-md gap-gutter-sm">
          <div>
            <h1 className="font-headline text-headline-md text-on-surface uppercase">
              Módulos BTL
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              Arrastra al plano o haz clic para añadir
            </p>
          </div>
          <span className="font-label text-label-sm text-primary tabular-nums whitespace-nowrap">
            {String(modules.length).padStart(2, '0')} DISP.
          </span>
        </div>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface uppercase">
            Filtrar inventario
          </span>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-on-surface-variant absolute left-3 pointer-events-none"
            >
              search
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Stand, photobooth, barra..."
              className="w-full bg-surface-container-lowest border border-outline rounded pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>
        </label>

        <div className="flex flex-col gap-gutter-sm">
          {filteredModules.map((mod) => (
            <div
              key={mod.id}
              role="button"
              tabIndex={0}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('text/orange-module-id', mod.id);
              }}
              onClick={() => onAddModule(mod)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onAddModule(mod);
                }
              }}
              className="bg-surface-container border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-sm hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-state-change cursor-grab active:cursor-grabbing"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-title text-title-md text-on-surface truncate">
                  {mod.name}
                </span>
                <span className="font-label text-label-sm text-primary tabular-nums shrink-0">
                  {formatMoney(mod.price, currency)}
                </span>
              </div>
              <ResilientImage
                src={mod.photo}
                alt={mod.name}
                className="w-full h-24 object-cover rounded-sm border border-outline-variant pointer-events-none"
                fallbackLabel={mod.name}
              />
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  {mod.code} • {mod.dims.toUpperCase()}
                </span>
                <span className="font-label text-label-sm text-on-surface uppercase whitespace-nowrap">
                  + Añadir
                </span>
              </div>
            </div>
          ))}
          {filteredModules.length === 0 && (
            <div className="p-gutter-md border border-dashed border-outline-variant rounded text-center font-body text-body-sm text-on-surface-variant">
              No se encontraron módulos para &ldquo;{search}&rdquo;.
            </div>
          )}
        </div>
      </aside>

      {/* Center Zone: 2D/3D Floorplan Stage (6 cols on desktop, full on mobile) */}
      <section className="col-span-12 lg:col-span-6 bg-surface relative flex flex-col justify-between p-gutter-md md:p-gutter-lg gap-gutter-md overflow-hidden">
        {/* Top Telemetry Bar */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm md:gap-gutter-md border-b border-outline-variant pb-gutter-sm md:pb-gutter-md z-10">
          <div className="flex flex-col md:flex-row md:items-center gap-gutter-xs md:gap-gutter-md">
            <span className="md:hidden font-headline text-headline-lg-mobile text-on-surface uppercase">
              Fest Bebidas 2026
            </span>
            <span className="hidden md:inline px-gutter-sm py-gutter-xs bg-surface-container border border-outline-variant rounded-sm font-label text-label-sm text-on-surface tabular-nums whitespace-nowrap">
              PLANO: 10.0M × 8.0M (80 M²)
            </span>
            <span className="px-gutter-sm py-gutter-xs bg-primary-container text-on-primary-container rounded-sm font-label text-label-sm uppercase whitespace-nowrap w-fit">
              {is3D ? 'VISTA 3D ISOMÉTRICA' : 'MODO 2D ORTOGONAL'}
            </span>
          </div>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={onRotateSelected}
              disabled={!selectedItem}
              aria-label="Rotar módulo seleccionado 90 grados"
              className="inline-flex items-center justify-center w-9 h-9 bg-surface-container-high text-on-surface border border-outline-variant rounded hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                rotate_right
              </span>
            </button>
            <button
              type="button"
              onClick={onDeleteSelected}
              disabled={!selectedItem}
              aria-label="Eliminar módulo seleccionado"
              className="inline-flex items-center justify-center w-9 h-9 bg-surface-container-high text-on-surface border border-outline-variant rounded hover:border-error hover:text-error disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                delete
              </span>
            </button>
          </div>
        </div>

        {/* Interactive Drafting Canvas */}
        <div className="flex-1 flex items-center justify-center py-gutter-lg md:py-gutter-xl px-gutter-md md:px-gutter-xl stage-3d-wrapper relative min-h-[300px] md:min-h-[480px]">
          <div
            ref={stageRef}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleStageDrop}
            onClick={() => onSelectInstance(null)}
            className={`stage-plane relative w-full max-w-xl aspect-[5/4] bg-surface-container-lowest border border-primary drafting-grid-mobile md:drafting-grid rounded-none ${
              is3D ? 'is-3d' : ''
            }`}
          >
            {/* Axis Rulers */}
            <div className="hidden sm:flex absolute -top-6 left-0 right-0 justify-between font-label text-label-sm text-on-surface-variant tabular-nums pointer-events-none">
              <span>0.0M</span>
              <span>2.5M</span>
              <span>5.0M</span>
              <span>7.5M</span>
              <span>10.0M</span>
            </div>
            <div className="hidden sm:flex absolute -left-9 top-0 bottom-0 flex-col justify-between font-label text-label-sm text-on-surface-variant tabular-nums pointer-events-none">
              <span>0M</span>
              <span>4M</span>
              <span>8M</span>
            </div>

            {/* Placed Modules */}
            <div className="relative w-full h-full">
              {placed.map((item) => {
                const isSelected = item.instanceId === selectedInstanceId;
                const widthPct = item.rot % 180 === 0 ? item.w : item.h;
                const heightPct = item.rot % 180 === 0 ? item.h : item.w;
                return (
                  <div
                    key={item.instanceId}
                    onPointerDown={(e) => handleBoxPointerDown(e, item)}
                    onPointerMove={handleBoxPointerMove}
                    onPointerUp={handleBoxPointerUp}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      left: `${item.x}%`,
                      top: `${item.y}%`,
                      width: `${widthPct}%`,
                      height: `${heightPct}%`,
                      touchAction: 'none',
                    }}
                    className={`module-box absolute cursor-move select-none flex flex-col justify-between p-1.5 md:p-gutter-sm border ${
                      isSelected
                        ? 'bg-primary text-on-primary border-on-primary z-20'
                        : 'bg-surface-container-high text-on-surface border-primary z-10 hover:bg-surface-container-highest'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-gutter-xs pointer-events-none">
                      <span className="font-label text-label-sm uppercase truncate">
                        {item.code}
                      </span>
                      <span className="hidden sm:inline font-label text-label-sm tabular-nums shrink-0">
                        {formatMoney(item.price, currency)}
                      </span>
                    </div>
                    <div className="pointer-events-none min-w-0">
                      <div className="hidden sm:block font-title text-title-md leading-tight truncate">
                        {item.name}
                      </div>
                      <div className="font-label text-label-sm opacity-85 tabular-nums truncate">
                        <span className="sm:hidden">{formatMoney(item.price, currency)}</span>
                        <span className="hidden sm:inline">{item.dims}</span>
                      </div>
                    </div>

                    {/* 3D Extruded Walls */}
                    {is3D && (
                      <>
                        <div className="module-extrusion-front absolute inset-x-0 -bottom-4 md:-bottom-5 h-4 md:h-5 bg-primary-container border-x border-b border-primary opacity-95 pointer-events-none" />
                        <div className="module-extrusion-right absolute -right-4 md:-right-5 inset-y-0 w-4 md:w-5 bg-primary/35 border-y border-r border-primary pointer-events-none" />
                      </>
                    )}
                  </div>
                );
              })}

              {placed.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-gutter-lg text-center gap-gutter-xs pointer-events-none">
                  <span
                    className="material-symbols-outlined text-outline text-headline-lg"
                    aria-hidden="true"
                  >
                    drag_pan
                  </span>
                  <span className="font-label text-label-md text-on-surface-variant uppercase">
                    Arrastra o añade un módulo desde la biblioteca
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Floating Capsule Dock (2D / 3D Switcher) */}
        <div className="flex justify-center pt-gutter-xs md:pt-gutter-md z-20">
          <div className="inline-flex items-center gap-gutter-xs p-gutter-xs bg-surface-container-high border border-outline rounded-full">
            <button
              type="button"
              onClick={() => setIs3D(false)}
              className={`px-gutter-md md:px-gutter-lg py-gutter-xs md:py-gutter-sm rounded-full font-label text-label-sm md:text-label-md uppercase transition-colors duration-state-change whitespace-nowrap ${
                !is3D
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface hover:bg-surface-container-highest'
              }`}
            >
              Plano 2D
            </button>
            <button
              type="button"
              onClick={() => setIs3D(true)}
              className={`px-gutter-md md:px-gutter-lg py-gutter-xs md:py-gutter-sm rounded-full font-label text-label-sm md:text-label-md uppercase transition-colors duration-state-change whitespace-nowrap ${
                is3D
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface hover:bg-surface-container-highest'
              }`}
            >
              Vista 3D
            </button>
          </div>
        </div>

        {/* MOBILE Horizontal Module Strip */}
        <div className="lg:hidden flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-on-surface uppercase">
              Toca para añadir
            </h2>
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              DESLIZA →
            </span>
          </div>
          <div className="flex gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar">
            {modules.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => onAddModule(mod)}
                className="shrink-0 w-40 bg-surface-container border border-outline-variant rounded p-gutter-sm text-left flex flex-col gap-gutter-xs hover:border-primary transition-colors"
              >
                <ResilientImage
                  src={mod.photo}
                  alt={mod.name}
                  className="w-full h-16 object-cover rounded-sm"
                  fallbackLabel={mod.shortName}
                />
                <span className="font-title text-title-md text-on-surface truncate">
                  {mod.shortName}
                </span>
                <span className="font-label text-label-sm text-primary tabular-nums">
                  {formatMoney(mod.price, currency)} • + Añadir
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Right Zone: Live Itemized Quote (3 cols on desktop, compact card on mobile) */}
      <aside className="col-span-12 lg:col-span-3 bg-surface-container-low border-t lg:border-t-0 lg:border-l border-outline-variant p-gutter-md md:p-gutter-lg flex flex-col justify-between gap-gutter-lg lg:max-h-[calc(100vh-4rem)] lg:sticky lg:top-16 overflow-y-auto">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between border-b border-outline-variant pb-gutter-md gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface uppercase">
              Cotización en vivo
            </h2>
            <div className="flex items-center gap-gutter-xs">
              <CurrencyToggle currency={currency} onChange={onCurrencyChange} />
              <span className="px-gutter-sm py-gutter-xs bg-surface-container-high border border-outline-variant rounded-sm font-label text-label-sm text-primary tabular-nums whitespace-nowrap">
                {countLabel}
              </span>
            </div>
          </div>

          <div className="w-full overflow-x-auto border border-outline-variant rounded bg-surface-container-lowest">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container border-b border-outline-variant">
                <tr>
                  <th scope="col" className="px-gutter-md py-gutter-sm">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      Elemento
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm text-right">
                    <span className="font-label text-label-sm text-on-surface-variant uppercase">
                      Tarifa
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {placed.map((item) => {
                  const isSelected = item.instanceId === selectedInstanceId;
                  return (
                    <tr
                      key={item.instanceId}
                      onClick={() => onSelectInstance(item.instanceId)}
                      className={`cursor-pointer transition-colors duration-state-change ${
                        isSelected ? 'bg-surface-container-high' : 'hover:bg-surface-container'
                      }`}
                    >
                      <td className="px-gutter-md py-gutter-sm">
                        <div className="font-body text-body-sm text-on-surface">{item.name}</div>
                        <div className="font-label text-label-sm text-on-surface-variant tabular-nums">
                          {item.dims}
                        </div>
                      </td>
                      <td className="px-gutter-md py-gutter-sm text-right">
                        <span className="font-label text-label-md text-on-surface tabular-nums whitespace-nowrap">
                          {formatMoney(item.price, currency)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
                {placed.length === 0 && (
                  <tr>
                    <td
                      colSpan={2}
                      className="px-gutter-md py-gutter-md text-center font-body text-body-sm text-on-surface-variant"
                    >
                      Sin módulos en plano
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Selected Module Inspector */}
          <div className="bg-surface-container border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-primary uppercase">
              Módulo seleccionado
            </span>
            <span className="font-title text-title-md text-on-surface">
              {selectedItem ? selectedItem.name : 'Ningún módulo seleccionado'}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {selectedItem
                ? `${selectedItem.dims} • Rotación ${selectedItem.rot}°`
                : 'Haz clic en un bloque del plano'}
            </span>
          </div>
        </div>

        {/* Totals & Actions */}
        <div className="border-t border-outline-variant pt-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-sm text-on-surface-variant">
                Subtotal módulos
              </span>
              <span className="font-label text-label-md text-on-surface tabular-nums whitespace-nowrap">
                {formatMoney(subtotal, currency, true)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-sm text-on-surface-variant">
                Montaje y logística (12%)
              </span>
              <span className="font-label text-label-md text-on-surface tabular-nums whitespace-nowrap">
                {formatMoney(logistics, currency, true)}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-outline-variant pt-gutter-sm mt-gutter-xs gap-gutter-sm">
              <span className="font-headline text-headline-md text-on-surface uppercase">
                Total estimado
              </span>
              <span className="font-headline text-headline-lg text-primary tabular-nums whitespace-nowrap">
                {formatMoney(total, currency)}
              </span>
            </div>
          </div>

          <div className="hidden lg:flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('approval')}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-primary text-on-primary rounded font-label text-label-lg uppercase tracking-wider hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
            >
              Solicitar aprobación
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-surface-container-high text-on-surface border border-outline rounded font-label text-label-lg uppercase tracking-wider hover:bg-surface-container-highest transition-colors duration-state-change whitespace-nowrap"
            >
              {draftSaved ? 'Borrador guardado' : 'Guardar borrador 2D/3D'}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Sticky Bottom Quote Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-surface-container-lowest border-t border-outline-variant px-gutter-md py-gutter-sm z-30 flex items-center justify-between gap-gutter-md">
        <div>
          <span className="font-label text-label-sm text-on-surface-variant uppercase block">
            Total estimado
          </span>
          <span className="font-headline text-headline-md text-primary tabular-nums">
            {formatMoney(total, currency, true)}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('approval')}
          className="px-gutter-lg py-gutter-sm bg-primary text-on-primary rounded font-label text-label-md uppercase whitespace-nowrap"
        >
          Aprobar
        </button>
      </div>
    </main>
  );
}
