import { BRAND_LOGO_URL, type AppView, type QuoteStatus } from '../data/activations';
import { ResilientImage } from './ResilientImage';

interface AppHeaderProps {
  view: AppView;
  onNavigate: (view: AppView) => void;
  quoteStatus: QuoteStatus;
  onScrollToFlow?: () => void;
}

export function AppHeader({ view, onNavigate, quoteStatus, onScrollToFlow }: AppHeaderProps) {
  if (view === 'landing') {
    return (
      <header className="w-full border-b border-outline-variant bg-surface-container-lowest sticky top-0 z-30">
        {/* Desktop Multi-Cell Hairline Top Bar */}
        <div className="hidden md:grid grid-cols-12 items-stretch min-h-16">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="col-span-3 flex items-center gap-gutter-md px-gutter-lg border-r border-outline-variant text-left hover:bg-surface-container-low transition-colors duration-state-change"
          >
            <ResilientImage
              src={BRAND_LOGO_URL}
              alt="Orange Marketing"
              className="h-9 w-auto object-contain rounded-sm"
              fallbackLabel="ORANGE"
            />
          </button>

          <nav aria-label="Secciones" className="col-span-6 grid grid-cols-3 items-stretch">
            <button
              type="button"
              onClick={() => {
                if (onScrollToFlow) {
                  onScrollToFlow();
                } else {
                  document.getElementById('flujo')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="flex items-center justify-center px-gutter-md border-r border-outline-variant font-label text-label-md text-on-surface-variant uppercase hover:text-on-surface hover:bg-surface-container-low transition-colors duration-state-change whitespace-nowrap"
            >
              Cómo funciona
            </button>
            <button
              type="button"
              onClick={() => onNavigate('agency')}
              className="flex items-center justify-center px-gutter-md border-r border-outline-variant font-label text-label-md text-on-surface-variant uppercase hover:text-on-surface hover:bg-surface-container-low transition-colors duration-state-change whitespace-nowrap"
            >
              Para Agencias
            </button>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="flex items-center justify-center px-gutter-md border-r border-outline-variant font-label text-label-md text-on-surface-variant uppercase hover:text-on-surface hover:bg-surface-container-low transition-colors duration-state-change whitespace-nowrap"
            >
              Catálogo
            </button>
          </nav>

          <button
            type="button"
            onClick={() => onNavigate('configurator')}
            className="col-span-3 flex items-center justify-center gap-gutter-sm px-gutter-lg bg-primary text-on-primary font-label text-label-lg uppercase hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              view_in_ar
            </span>
            <span>Probar Configurador</span>
          </button>
        </div>

        {/* Mobile Two-Cell Hairline Top Bar */}
        <div className="grid md:hidden grid-cols-12 items-stretch min-h-14">
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="col-span-7 flex items-center gap-gutter-sm px-gutter-md border-r border-outline-variant text-left"
          >
            <ResilientImage
              src={BRAND_LOGO_URL}
              alt="Orange Marketing"
              className="h-7 w-auto object-contain rounded-sm"
              fallbackLabel="ORANGE"
            />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('configurator')}
            className="col-span-5 flex items-center justify-center gap-gutter-xs px-gutter-sm bg-primary text-on-primary font-label text-label-sm uppercase whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              view_in_ar
            </span>
            <span>Plano 2D/3D</span>
          </button>
        </div>
      </header>
    );
  }

  const isCatalogActive = view === 'catalog' || view === 'detail';
  const isConfigActive = view === 'configurator';
  const isAgencyActive = view === 'agency';

  const mobileLabel =
    view === 'catalog'
      ? 'CATÁLOGO'
      : view === 'detail'
        ? 'FICHA TÉCNICA'
        : view === 'configurator'
          ? '2D/3D'
          : view === 'approval'
            ? 'COT-2026-084'
            : 'AGENCIA';

  const mobileAction = (() => {
    if (view === 'catalog') {
      return {
        label: 'Plano 2D/3D',
        icon: 'view_in_ar',
        target: 'configurator' as AppView,
        primary: true,
      };
    }
    if (view === 'detail') {
      return {
        label: 'Catálogo',
        icon: 'arrow_back',
        target: 'catalog' as AppView,
        primary: true,
      };
    }
    if (view === 'configurator') {
      return {
        label: 'Catálogo',
        icon: 'grid_view',
        target: 'catalog' as AppView,
        primary: false,
      };
    }
    if (view === 'agency') {
      return {
        label: 'Cotizaciones',
        icon: 'fact_check',
        target: 'approval' as AppView,
        primary: true,
      };
    }
    return {
      label: 'Plano 2D/3D',
      icon: 'view_in_ar',
      target: 'configurator' as AppView,
      primary: false,
    };
  })();

  return (
    <header className="w-full border-b border-outline-variant bg-surface-container-lowest sticky top-0 z-30">
      {/* Desktop Multi-Cell Hairline Shell */}
      <div className="hidden md:grid grid-cols-12 items-stretch min-h-16">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="col-span-3 flex items-center gap-gutter-md px-gutter-lg border-r border-outline-variant hover:bg-surface-container-low transition-colors duration-state-change text-left"
        >
          <ResilientImage
            src={BRAND_LOGO_URL}
            alt="Orange Marketing"
            className="h-9 w-auto object-contain rounded-sm shrink-0"
            fallbackLabel="ORANGE"
          />
          <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wider hidden xl:inline whitespace-nowrap">
            STUDIO 2D/3D
          </span>
        </button>

        <nav aria-label="Navegación principal" className="col-span-6 grid grid-cols-3 items-stretch">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            aria-current={isCatalogActive ? 'page' : undefined}
            className={`flex items-center justify-center gap-gutter-sm px-gutter-md border-r border-outline-variant font-label text-label-md uppercase transition-colors duration-state-change whitespace-nowrap ${
              isCatalogActive
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              grid_view
            </span>
            <span>Catálogo</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('configurator')}
            aria-current={isConfigActive ? 'page' : undefined}
            className={`flex items-center justify-center gap-gutter-sm px-gutter-md border-r border-outline-variant font-label text-label-md uppercase transition-colors duration-state-change whitespace-nowrap ${
              isConfigActive
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              view_in_ar
            </span>
            <span>Configurador 2D/3D</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('agency')}
            aria-current={isAgencyActive ? 'page' : undefined}
            className={`flex items-center justify-center gap-gutter-sm px-gutter-md border-r border-outline-variant font-label text-label-md uppercase transition-colors duration-state-change whitespace-nowrap ${
              isAgencyActive
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              upload_file
            </span>
            <span>Panel Agencia</span>
          </button>
        </nav>

        <div className="col-span-3 flex items-center justify-between px-gutter-lg gap-gutter-sm">
          {view === 'approval' ? (
            <>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  Folio
                </span>
                <span className="font-title text-title-md text-on-surface tabular-nums truncate">
                  COT-2026-084
                </span>
              </div>
              <span
                className={`px-gutter-sm py-gutter-xs rounded-sm font-label text-label-sm uppercase whitespace-nowrap shrink-0 ${
                  quoteStatus === 'approved'
                    ? 'bg-success text-on-success'
                    : 'bg-warning text-on-warning'
                }`}
              >
                {quoteStatus === 'approved' ? 'Aprobado' : 'En revisión'}
              </span>
            </>
          ) : view === 'agency' ? (
            <>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  Cuenta agencia
                </span>
                <span className="font-title text-title-md text-on-surface truncate">
                  Vértice BTL Studio
                </span>
              </div>
              <span className="px-gutter-sm py-gutter-xs bg-primary-container text-on-primary-container rounded-sm font-label text-label-sm uppercase whitespace-nowrap shrink-0">
                Agencia
              </span>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onNavigate('approval')}
                className="flex flex-col text-left min-w-0 hover:opacity-80 transition-opacity"
                title="Ver estado de cotización COT-2026-084"
              >
                <span className="font-label text-label-sm text-on-surface-variant uppercase">
                  Proyecto activo
                </span>
                <span className="font-title text-title-md text-on-surface truncate">
                  Fest Bebidas 2026
                </span>
              </button>
              <span className="px-gutter-sm py-gutter-xs bg-surface-container-high border border-outline-variant rounded-sm font-label text-label-sm text-primary uppercase whitespace-nowrap shrink-0">
                Cliente
              </span>
            </>
          )}
        </div>
      </div>

      {/* Mobile Two-Cell Hairline Top Bar */}
      <div className="grid md:hidden grid-cols-12 items-stretch min-h-14">
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="col-span-7 flex items-center gap-gutter-sm px-gutter-md border-r border-outline-variant text-left min-w-0"
        >
          <ResilientImage
            src={BRAND_LOGO_URL}
            alt="Orange Marketing"
            className="h-7 w-auto object-contain rounded-sm shrink-0"
            fallbackLabel="OM"
          />
          <span
            className={`font-label text-label-sm uppercase truncate ${
              view === 'detail' || view === 'agency' ? 'text-primary' : 'text-on-surface-variant'
            }`}
          >
            {mobileLabel}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate(mobileAction.target)}
          className={`col-span-5 flex items-center justify-center gap-gutter-xs px-gutter-sm font-label text-label-sm uppercase whitespace-nowrap ${
            mobileAction.primary
              ? 'bg-primary text-on-primary'
              : 'bg-surface-container-low text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {mobileAction.icon}
          </span>
          <span>{mobileAction.label}</span>
        </button>
      </div>
    </header>
  );
}
