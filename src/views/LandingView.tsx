import {
  HERO_ACTIVATION_URL,
  formatMoney,
  type AppView,
  type Currency,
} from '../data/activations';
import { ResilientImage } from '../components/ResilientImage';

interface LandingViewProps {
  onNavigate: (view: AppView) => void;
  quoteTotalUsd: number;
  currency: Currency;
  placedCount: number;
}

export function LandingView({
  onNavigate,
  quoteTotalUsd,
  currency,
  placedCount,
}: LandingViewProps) {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hard-Cut Hero Band */}
      <section className="w-full border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section grid grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center">
          <div className="col-span-12 lg:col-span-6 flex flex-col gap-gutter-lg">
            <span className="inline-flex w-fit px-gutter-sm py-gutter-xs bg-primary-container text-on-primary-container rounded-sm font-label text-label-md uppercase">
              PÁSATE A LO NARANJA • SAAS BTL
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface uppercase text-balance">
              Arma, cotiza y visualiza tu activación en 2D y 3D
            </h1>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Las agencias cargan su inventario de stands y módulos con tarifas reales. Tus clientes
              arrastran cada elemento al plano de su evento, cotizan al instante y validan el volumen
              en 3D sin esperar días por un PDF.
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => onNavigate('configurator')}
                className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md bg-primary text-on-primary rounded font-label text-label-lg uppercase hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  view_in_ar
                </span>
                <span>Armar mi evento ahora</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('agency')}
                className="inline-flex items-center gap-gutter-sm px-gutter-xl py-gutter-md bg-surface-container-high text-on-surface border border-outline rounded font-label text-label-lg uppercase hover:border-primary transition-colors duration-state-change whitespace-nowrap"
              >
                <span>Subir catálogo como agencia</span>
              </button>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 relative">
            <div className="border border-primary bg-surface-container-low p-gutter-sm rounded-none">
              <ResilientImage
                src={HERO_ACTIVATION_URL}
                alt="Activación experiencial 3D de Orange Marketing"
                className="w-full h-64 md:h-80 object-cover"
                fallbackLabel="ACTIVACIÓN 3D • ORANGE MARKETING"
              />
              <div className="grid grid-cols-3 border-t border-outline-variant bg-surface-container-lowest pt-gutter-sm mt-gutter-sm px-gutter-sm pb-gutter-xs gap-gutter-sm">
                <div>
                  <div className="font-label text-label-sm text-on-surface-variant uppercase">
                    Plano
                  </div>
                  <div className="font-label text-label-md text-on-surface tabular-nums">
                    10.0m × 8.0m
                  </div>
                </div>
                <div>
                  <div className="font-label text-label-sm text-on-surface-variant uppercase">
                    Vista ({placedCount} mód.)
                  </div>
                  <div className="font-label text-label-md text-primary uppercase">
                    2D + 3D En Vivo
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-label text-label-sm text-on-surface-variant uppercase">
                    Cotización
                  </div>
                  <div className="font-label text-label-md text-on-surface tabular-nums">
                    {formatMoney(quoteTotalUsd, currency, true)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ruled Schematic Workflow Band */}
      <section
        id="flujo"
        className="w-full border-b border-outline-variant bg-surface-container-low"
      >
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-md">
            <span className="font-label text-label-md text-primary uppercase">
              ARQUITECTURA DE FLUJO
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase">
              Del inventario de agencia al plano 3D en tres pasos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-outline-variant bg-surface-container-lowest divide-y md:divide-y-0 md:divide-x divide-outline-variant">
            <button
              type="button"
              onClick={() => onNavigate('agency')}
              className="p-gutter-lg flex flex-col gap-gutter-md text-left hover:bg-surface-container-low transition-colors duration-state-change group"
            >
              <span className="font-label text-label-lg text-primary uppercase">
                FASE 01 • AGENCIA
              </span>
              <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors">
                Sube módulos y tarifas
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Carga fotos reales, medidas exactas en metros, precio base y archivo 3D desde el
                panel de agencia.
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="p-gutter-lg flex flex-col gap-gutter-md text-left hover:bg-surface-container-low transition-colors duration-state-change group"
            >
              <span className="font-label text-label-lg text-primary uppercase">
                FASE 02 • CLIENTE
              </span>
              <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors">
                Arrastra al plano y cotiza
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                El cliente toma los módulos de la plataforma, los acomoda en su espacio y ve el
                desglose y subtotal en vivo.
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('configurator')}
              className="p-gutter-lg flex flex-col gap-gutter-md text-left hover:bg-surface-container-low transition-colors duration-state-change group"
            >
              <span className="font-label text-label-lg text-primary uppercase">
                FASE 03 • VALIDACIÓN
              </span>
              <h3 className="font-title text-title-lg text-on-surface group-hover:text-primary transition-colors">
                Previsualiza en 2D y 3D
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Cambia entre plano ortogonal 2D y vista isométrica 3D antes de enviar la cotización
                final a producción.
              </p>
            </button>
          </div>
        </div>
      </section>

      <footer className="w-full mt-auto border-t border-outline-variant bg-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
          <span className="font-label text-label-sm text-on-surface-variant uppercase">
            ORANGE MARKETING • &quot;PÁSATE A LO NARANJA&quot;
          </span>
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="font-label text-label-sm text-on-surface-variant uppercase hover:text-primary transition-colors whitespace-nowrap"
            >
              Catálogo
            </button>
            <button
              type="button"
              onClick={() => onNavigate('configurator')}
              className="font-label text-label-sm text-on-surface-variant uppercase hover:text-primary transition-colors whitespace-nowrap"
            >
              Configurador 2D/3D
            </button>
            <button
              type="button"
              onClick={() => onNavigate('agency')}
              className="font-label text-label-sm text-on-surface-variant uppercase hover:text-primary transition-colors whitespace-nowrap"
            >
              Panel Agencia
            </button>
            <button
              type="button"
              onClick={() => onNavigate('approval')}
              className="font-label text-label-sm text-on-surface-variant uppercase hover:text-primary transition-colors whitespace-nowrap"
            >
              Aprobación
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
