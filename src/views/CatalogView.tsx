import { useMemo, useState } from 'react';
import {
  formatMoney,
  type ActivationCategory,
  type ActivationModule,
  type AppView,
  type Currency,
} from '../data/activations';
import { ResilientImage } from '../components/ResilientImage';
import { CurrencyToggle } from '../components/CurrencyToggle';

type FilterValue = 'all' | ActivationCategory;

interface CatalogViewProps {
  modules: ActivationModule[];
  placedCount: number;
  quoteTotalUsd: number;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  onOpenDetail: (moduleId: string) => void;
  onAddToPlan: (module: ActivationModule) => void;
  onNavigate: (view: AppView) => void;
}

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'estructura', label: 'Estructuras' },
  { value: 'digital', label: 'Digital & Gamer' },
  { value: 'degustacion', label: 'Degustación' },
];

export function CatalogView({
  modules,
  placedCount,
  quoteTotalUsd,
  currency,
  onCurrencyChange,
  onOpenDetail,
  onAddToPlan,
  onNavigate,
}: CatalogViewProps) {
  const [filter, setFilter] = useState<FilterValue>('all');

  const filteredModules = useMemo(() => {
    if (filter === 'all') return modules;
    return modules.filter((mod) => mod.category === filter);
  }, [modules, filter]);

  const activeAgenciesCount = useMemo(() => {
    return new Set(modules.map((m) => m.agency)).size;
  }, [modules]);

  return (
    <div className="flex-1 flex flex-col">
      {/* Compact Editorial Banner */}
      <section className="w-full border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg md:py-gutter-xl grid grid-cols-12 gap-gutter-md md:gap-gutter-lg items-center">
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <span className="font-label text-label-sm md:text-label-md text-primary uppercase tracking-wider">
              <span className="md:hidden">MÓDULOS VERIFICADOS</span>
              <span className="hidden md:inline">BIBLIOTECA VERIFICADA DE AGENCIAS BTL</span>
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase">
              <span className="md:hidden">Catálogo para tu evento</span>
              <span className="hidden md:inline">Catálogo de módulos para tu evento</span>
            </h1>
            <p className="font-body text-body-sm md:text-body-md text-on-surface-variant max-w-prose">
              Explora activaciones reales con medidas exactas en metros, tarifa transparente y
              modelo 3D listo para arrastrar a tu plano.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-5 hidden md:flex flex-wrap items-center justify-start lg:justify-end gap-gutter-md">
            <div className="bg-surface-container border border-outline-variant rounded p-gutter-md flex flex-col">
              <span className="font-headline text-headline-md text-primary tabular-nums">
                {modules.length}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Módulos 3D listos
              </span>
            </div>
            <div className="bg-surface-container border border-outline-variant rounded p-gutter-md flex flex-col">
              <span className="font-headline text-headline-md text-on-surface tabular-nums">
                {activeAgenciesCount}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Agencias activas
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('configurator')}
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-md bg-primary text-on-primary rounded font-label text-label-lg uppercase hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                view_in_ar
              </span>
              <span>Ir al configurador</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3:1 Ruled Layout: Activation Grid + Event Context Rail */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-lg py-gutter-md md:py-gutter-xl grid grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
        <section className="col-span-12 lg:col-span-9 flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <span className="font-label text-label-sm md:text-label-md text-on-surface-variant uppercase tabular-nums">
                MOSTRANDO {filteredModules.length}{' '}
                {filteredModules.length === 1 ? 'ACTIVACIÓN' : 'ACTIVACIONES'}
              </span>
              <CurrencyToggle currency={currency} onChange={onCurrencyChange} />
            </div>
            <div className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar max-w-full">
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setFilter(opt.value)}
                    className={`shrink-0 px-gutter-md py-gutter-xs rounded-full font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container border border-outline-variant text-on-surface hover:border-primary'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
            {filteredModules.map((mod) => (
              <article
                key={mod.id}
                className="bg-surface-container-low border border-outline-variant rounded p-gutter-md flex flex-col justify-between gap-gutter-md h-full hover:border-outline transition-colors duration-state-change"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => onOpenDetail(mod.id)}
                    className="block w-full text-left overflow-hidden rounded-sm border border-outline-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <ResilientImage
                      src={mod.photo}
                      alt={mod.name}
                      className="w-full h-36 md:h-40 object-cover hover:scale-[1.02] transition-transform duration-view-switch"
                      fallbackLabel={mod.name}
                    />
                  </button>
                  <header className="flex items-start justify-between gap-gutter-sm pt-gutter-xs">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(mod.id)}
                        className="font-title text-title-md md:text-title-lg text-on-surface hover:text-primary transition-colors text-left block truncate max-w-full"
                      >
                        {mod.name}
                      </button>
                      <p className="font-label text-label-sm text-on-surface-variant uppercase">
                        {mod.agency} • {mod.dims.toUpperCase()}
                      </p>
                    </div>
                    <span className="font-label text-label-md md:text-label-lg text-primary tabular-nums shrink-0">
                      {formatMoney(mod.price, currency)}
                    </span>
                  </header>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {mod.shortDescription}
                  </p>
                </div>

                <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => onOpenDetail(mod.id)}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-success uppercase hover:underline whitespace-nowrap"
                  >
                    <span>2D + 3D</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      open_in_new
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToPlan(mod)}
                    className="px-gutter-md py-gutter-sm bg-primary text-on-primary rounded font-label text-label-md uppercase hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
                  >
                    Añadir al plano
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </section>

        {/* Right 3 Cols: Event Context Rail */}
        <aside className="col-span-12 lg:col-span-3 bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-lg lg:sticky lg:top-20">
          <div className="border-b border-outline-variant pb-gutter-md">
            <h2 className="font-headline text-headline-md text-on-surface uppercase">
              Tu evento actual
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Resumen en tiempo real del configurador
            </p>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex justify-between gap-gutter-sm">
              <span className="font-body text-body-sm text-on-surface-variant">
                Superficie disponible
              </span>
              <span className="font-label text-label-md text-on-surface tabular-nums whitespace-nowrap">
                10.0m × 8.0m
              </span>
            </div>
            <div className="flex justify-between gap-gutter-sm">
              <span className="font-body text-body-sm text-on-surface-variant">
                Módulos en plano
              </span>
              <span className="font-label text-label-md text-primary tabular-nums whitespace-nowrap">
                {placedCount} {placedCount === 1 ? 'activo' : 'activos'}
              </span>
            </div>
            <div className="flex justify-between gap-gutter-sm">
              <span className="font-body text-body-sm text-on-surface-variant">
                Cotización parcial
              </span>
              <span className="font-label text-label-md text-on-surface tabular-nums whitespace-nowrap">
                {formatMoney(quoteTotalUsd, currency, true)}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('configurator')}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-primary text-on-primary rounded font-label text-label-lg uppercase hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
            >
              Abrir vista 2D / 3D
            </button>
            <button
              type="button"
              onClick={() => onNavigate('approval')}
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-surface-container-high border border-outline text-on-surface rounded font-label text-label-md uppercase hover:border-primary transition-colors duration-state-change whitespace-nowrap"
            >
              Revisar cotización
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}
