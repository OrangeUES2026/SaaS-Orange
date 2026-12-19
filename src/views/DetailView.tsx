import { useState } from 'react';
import {
  formatMoney,
  type ActivationModule,
  type AppView,
  type Currency,
} from '../data/activations';
import { ResilientImage } from '../components/ResilientImage';
import { CurrencyToggle } from '../components/CurrencyToggle';

type StageMode = 'foto' | '2d' | '3d';

interface DetailViewProps {
  modules: ActivationModule[];
  selectedModuleId: string;
  onSelectModule: (id: string) => void;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  onAddToPlan: (module: ActivationModule) => void;
  onNavigate: (view: AppView) => void;
}

export function DetailView({
  modules,
  selectedModuleId,
  onSelectModule,
  currency,
  onCurrencyChange,
  onAddToPlan,
  onNavigate,
}: DetailViewProps) {
  const [stageMode, setStageMode] = useState<StageMode>('3d');
  const [rotation, setRotation] = useState(0);

  const activeModule = modules.find((m) => m.id === selectedModuleId) ?? modules[0];
  if (!activeModule) return null;

  const badgeLabel =
    stageMode === 'foto'
      ? 'FOTOGRAFÍA DE REFERENCIA'
      : stageMode === '2d'
        ? 'PLANO 2D ORTOGONAL'
        : 'VISOR 3D ISOMÉTRICO';

  const cadTransform =
    stageMode === '3d'
      ? `rotateX(52deg) rotateZ(${-32 + rotation}deg) scale(0.86)`
      : `rotate(${rotation}deg)`;

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-lg py-gutter-md md:py-gutter-xl pb-24 md:pb-gutter-xl flex flex-col gap-gutter-md md:gap-gutter-xl">
      {/* Contextual Breadcrumb + Module Switcher + Currency Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm md:gap-gutter-md max-w-full">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="hidden md:inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-surface-container-high border border-outline-variant rounded-sm font-label text-label-sm text-on-surface uppercase hover:border-primary transition-colors duration-state-change whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Volver al catálogo</span>
          </button>

          <div
            className="flex items-center gap-gutter-xs overflow-x-auto no-scrollbar max-w-full"
            role="tablist"
            aria-label="Seleccionar activación"
          >
            {modules.map((mod) => {
              const isSelected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    onSelectModule(mod.id);
                    setRotation(0);
                  }}
                  className={`shrink-0 px-gutter-md py-gutter-xs rounded-full font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container border border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  <span className="md:hidden">{mod.shortName}</span>
                  <span className="hidden md:inline">{mod.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <CurrencyToggle currency={currency} onChange={onCurrencyChange} />
      </div>

      {/* Split Workspace: 7 Cols Visual/3D Stage + 5 Cols Technical Sheet */}
      <div className="grid grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
        {/* Left 7 Cols: Individual 2D / 3D / Photo Viewer */}
        <section className="col-span-12 lg:col-span-7 flex flex-col gap-gutter-md md:gap-gutter-lg">
          <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm md:p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="px-gutter-sm py-gutter-xs bg-surface-container-high border border-outline-variant rounded-sm font-label text-label-sm text-primary uppercase whitespace-nowrap">
                  {badgeLabel}
                </span>
                <span className="hidden sm:inline font-label text-label-sm text-on-surface-variant uppercase tabular-nums">
                  {activeModule.fullDims.toUpperCase()}
                </span>
              </div>

              {/* Capsule View Switcher */}
              <div className="inline-flex items-center gap-gutter-xs bg-surface-container-high border border-outline rounded-full p-gutter-xs">
                {(['foto', '2d', '3d'] as StageMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setStageMode(mode)}
                    className={`px-gutter-sm md:px-gutter-md py-gutter-xs rounded-full font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap ${
                      stageMode === mode
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface hover:bg-surface-container-highest'
                    }`}
                  >
                    {mode === 'foto' ? 'Foto' : mode.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {stageMode === 'foto' ? (
              <div className="w-full h-64 md:h-[380px] rounded-sm overflow-hidden border border-outline-variant bg-surface-container-lowest">
                <ResilientImage
                  src={activeModule.photo}
                  alt={activeModule.name}
                  className="w-full h-full object-cover"
                  fallbackLabel={activeModule.name}
                />
              </div>
            ) : (
              <div className="stage-3d-wrapper w-full h-64 md:h-[380px] bg-surface-container-lowest blueprint-grid border border-outline-variant rounded-sm flex items-center justify-center p-gutter-xl relative overflow-hidden">
                <div
                  className="stage-plane-detail w-56 md:w-72 h-36 md:h-48 bg-surface-container-high border-2 border-primary flex flex-col justify-between p-gutter-md relative"
                  style={{ transform: cadTransform }}
                >
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="font-label text-label-sm text-primary uppercase">
                      {activeModule.code} • .GLB
                    </span>
                    <span className="px-gutter-xs py-0.5 bg-surface-container border border-outline-variant text-primary rounded-sm font-label text-label-sm uppercase">
                      {activeModule.powerTag}
                    </span>
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-headline text-title-lg md:text-headline-md text-on-surface uppercase leading-tight">
                      {activeModule.name}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                      {activeModule.fullDims}
                    </span>
                  </div>

                  {/* 3D Extruded Walls */}
                  {stageMode === '3d' && (
                    <>
                      <div className="module-extrusion-front absolute inset-x-0 -bottom-6 h-6 bg-primary-container border-x border-b border-primary opacity-95 pointer-events-none" />
                      <div className="module-extrusion-right absolute -right-6 inset-y-0 w-6 bg-primary/35 border-y border-r border-primary pointer-events-none" />
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setRotation((prev) => (prev + 90) % 360)}
                  aria-label="Rotar modelo 90 grados"
                  className="absolute bottom-4 right-4 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-surface-container-high border border-outline rounded-sm font-label text-label-sm text-on-surface uppercase hover:border-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    rotate_right
                  </span>
                  <span className="tabular-nums">{rotation}°</span>
                </button>
              </div>
            )}
          </div>

          {/* Included Components Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
            <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs h-full">
              <span className="font-label text-label-sm text-primary uppercase">Estructura</span>
              <p className="font-body text-body-sm text-on-surface-variant">
                {activeModule.estructura}
              </p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs h-full">
              <span className="font-label text-label-sm text-primary uppercase">Iluminación</span>
              <p className="font-body text-body-sm text-on-surface-variant">
                {activeModule.iluminacion}
              </p>
            </div>
            <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs h-full">
              <span className="font-label text-label-sm text-primary uppercase">
                Personalización
              </span>
              <p className="font-body text-body-sm text-on-surface-variant">
                {activeModule.branding}
              </p>
            </div>
          </div>
        </section>

        {/* Right 5 Cols: Technical Sheet, Electrical Specs & CTA */}
        <aside className="col-span-12 lg:col-span-5 bg-surface-container-low border border-outline-variant rounded p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm border-b border-outline-variant pb-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                {activeModule.agency.toUpperCase()} • ARCHIVO .GLB LISTO
              </span>
              <span className="px-gutter-sm py-gutter-xs bg-success text-on-success rounded-sm font-label text-label-sm uppercase whitespace-nowrap">
                Disponible
              </span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase">
              {activeModule.name}
            </h1>
            <p className="font-body text-body-sm md:text-body-md text-on-surface-variant">
              {activeModule.description}
            </p>
            <div className="hidden md:flex items-baseline justify-between pt-gutter-sm">
              <span className="font-label text-label-sm text-on-surface-variant uppercase">
                Tarifa base por evento
              </span>
              <span className="font-headline text-headline-lg text-primary tabular-nums">
                {formatMoney(activeModule.price, currency, true)}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-label text-label-md text-on-surface uppercase">
              Ficha técnica y requerimientos
            </h2>
            <div className="w-full overflow-x-auto bg-surface-container-lowest border border-outline-variant rounded">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container border-b border-outline-variant">
                  <tr>
                    <th scope="col" className="px-gutter-md py-gutter-sm">
                      <span className="font-label text-label-sm text-on-surface-variant uppercase">
                        Parámetro
                      </span>
                    </th>
                    <th scope="col" className="px-gutter-md py-gutter-sm text-right">
                      <span className="font-label text-label-sm text-on-surface-variant uppercase">
                        Especificación
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  <tr>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface-variant">
                      Medidas (L × A × H)
                    </td>
                    <td className="px-gutter-md py-gutter-sm text-right font-label text-label-md text-on-surface tabular-nums">
                      {activeModule.fullDims}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface-variant">
                      Área mínima en piso
                    </td>
                    <td className="px-gutter-md py-gutter-sm text-right font-label text-label-md text-on-surface tabular-nums">
                      {activeModule.area}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface-variant">
                      Requerimiento eléctrico
                    </td>
                    <td className="px-gutter-md py-gutter-sm text-right font-label text-label-md text-primary tabular-nums">
                      {activeModule.electrico}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface-variant">
                      Peso / Carga en piso
                    </td>
                    <td className="px-gutter-md py-gutter-sm text-right font-label text-label-md text-on-surface tabular-nums">
                      {activeModule.peso}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface-variant">
                      Tiempo de montaje
                    </td>
                    <td className="px-gutter-md py-gutter-sm text-right font-label text-label-md text-on-surface tabular-nums">
                      {activeModule.montaje}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-gutter-md py-gutter-sm font-body text-body-sm text-on-surface-variant">
                      Red y conectividad
                    </td>
                    <td className="px-gutter-md py-gutter-sm text-right font-label text-label-md text-on-surface tabular-nums">
                      {activeModule.red}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onAddToPlan(activeModule)}
            className="hidden md:inline-flex w-full items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md bg-primary text-on-primary rounded font-label text-label-lg uppercase tracking-wider hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add_box
            </span>
            <span>Añadir al plano 2D/3D</span>
          </button>
        </aside>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-20 bg-surface-container-lowest border-t border-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col">
          <span className="font-label text-label-sm text-on-surface-variant uppercase">
            Tarifa base
          </span>
          <span className="font-headline text-headline-md text-primary tabular-nums">
            {formatMoney(activeModule.price, currency, true)}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onAddToPlan(activeModule)}
          className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm bg-primary text-on-primary rounded font-label text-label-md uppercase whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add_box
          </span>
          <span>Añadir al plano</span>
        </button>
      </div>
    </main>
  );
}
