import { useRef, useState } from 'react';
import {
  DEFAULT_MODULES,
  formatMoney,
  parseDimsToGridSize,
  type ActivationCategory,
  type ActivationModule,
  type AppView,
  type Currency,
  type QuoteStatus,
} from '../data/activations';
import { ResilientImage } from '../components/ResilientImage';
import { CurrencyToggle } from '../components/CurrencyToggle';

interface AgencyViewProps {
  modules: ActivationModule[];
  onPublishModule: (newMod: ActivationModule) => void;
  onOpenDetail: (moduleId: string) => void;
  quoteTotalUsd: number;
  placedCount: number;
  quoteStatus: QuoteStatus;
  onApproveQuote: () => void;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  onNavigate: (view: AppView) => void;
}

const CATEGORY_MAP: Record<ActivationCategory, string> = {
  estructura: 'Estructura',
  digital: 'Digital',
  degustacion: 'Degustación',
};

export function AgencyView({
  modules,
  onPublishModule,
  onOpenDetail,
  quoteTotalUsd,
  placedCount,
  quoteStatus,
  onApproveQuote,
  currency,
  onCurrencyChange,
  onNavigate,
}: AgencyViewProps) {
  const [name, setName] = useState('');
  const [dims, setDims] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<ActivationCategory>('estructura');
  const [modelFileName, setModelFileName] = useState<string>('');
  const [mobileFormOpen, setMobileFormOpen] = useState(false);
  const [publishedBanner, setPublishedBanner] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isApproved = quoteStatus === 'approved';
  const pendingQuotesCount = isApproved ? 1 : 2;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedDims = dims.trim() || '4.0m × 2.0m';
    const numericPrice = Math.max(50, parseInt(price, 10) || 1150);
    if (!trimmedName) return;

    const nextNum = modules.length + 1;
    const code = `MOD-${String(nextNum).padStart(2, '0')}`;
    const { w, h } = parseDimsToGridSize(trimmedDims);
    const defaultPhoto =
      DEFAULT_MODULES.find((m) => m.category === category)?.photo ?? DEFAULT_MODULES[0].photo;

    const created: ActivationModule = {
      id: `custom-${Date.now()}`,
      code,
      name: trimmedName,
      shortName: trimmedName.length > 14 ? trimmedName.slice(0, 14) : trimmedName,
      agency: 'Vértice BTL',
      category,
      categoryLabel: CATEGORY_MAP[category],
      dims: trimmedDims,
      fullDims: `${trimmedDims} × 2.8m`,
      area: `${Math.max(2, Math.round((w * h) / 28))}.0 m²`,
      price: numericPrice,
      shortDescription: 'Módulo cargado desde el portal de agencia con huella 2D/3D sincronizada.',
      description:
        'Activación publicada desde Vértice BTL Studio lista para arrastrar al plano 2D/3D y cotizar en tiempo real.',
      photo: defaultPhoto,
      gridW: w,
      gridH: h,
      electrico: category === 'digital' ? '220V Regulado • 2.5 kW' : '110V • 1.5 kW',
      powerTag: category === 'digital' ? '220V' : '110V',
      peso: '210 kg',
      montaje: '3 hrs montaje / 1.5 hrs desm.',
      red: category === 'digital' ? '1× RJ45 o Wi-Fi' : 'No requerida',
      estructura: 'Sistema modular de aluminio con anclajes de seguridad.',
      iluminacion: 'Tira LED perimetral 4000K integrada.',
      branding: 'Gráficos frontales intercambiables en vinil mate.',
      status: 'Publicado',
      modelFile: modelFileName || `${code.toLowerCase()}.glb`,
    };

    onPublishModule(created);
    setName('');
    setDims('');
    setPrice('');
    setModelFileName('');
    setMobileFormOpen(false);
    setPublishedBanner(`${created.code} "${created.name}" publicado en catálogo y configurador.`);
    window.setTimeout(() => setPublishedBanner(null), 3500);
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-gutter-lg py-gutter-md md:py-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl">
      {/* Header + KPI Row */}
      <section className="grid grid-cols-12 gap-gutter-md md:gap-gutter-lg items-end border-b border-outline-variant pb-gutter-md md:pb-gutter-lg">
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm md:text-label-md text-primary uppercase">
            <span className="md:hidden">VÉRTICE BTL STUDIO</span>
            <span className="hidden md:inline">PORTAL DE PUBLICACIÓN PARA AGENCIAS</span>
          </span>
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface uppercase">
              <span className="md:hidden">Panel de agencia</span>
              <span className="hidden md:inline">Inventario y modelos 2D/3D</span>
            </h1>
            <CurrencyToggle currency={currency} onChange={onCurrencyChange} />
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6 grid grid-cols-3 gap-gutter-sm md:gap-gutter-md">
          <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm md:p-gutter-md flex flex-col">
            <span className="font-headline text-headline-md text-primary tabular-nums">
              {String(modules.length).padStart(2, '0')}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              <span className="md:hidden">Módulos</span>
              <span className="hidden md:inline">Publicadas</span>
            </span>
          </div>
          <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm md:p-gutter-md flex flex-col">
            <span className="font-headline text-headline-md text-on-surface tabular-nums">
              {String(pendingQuotesCount).padStart(2, '0')}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              <span className="md:hidden">Por aprobar</span>
              <span className="hidden md:inline">Cotizaciones hoy</span>
            </span>
          </div>
          <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-sm md:p-gutter-md flex flex-col">
            <span className="font-headline text-headline-md text-success tabular-nums">100%</span>
            <span className="font-label text-label-sm text-on-surface-variant uppercase">
              <span className="md:hidden">2D / 3D</span>
              <span className="hidden md:inline">Listas 2D / 3D</span>
            </span>
          </div>
        </div>
      </section>

      {publishedBanner && (
        <div className="border border-success bg-surface-container-low rounded px-gutter-md py-gutter-sm font-label text-label-sm text-success uppercase flex items-center justify-between gap-gutter-sm">
          <span>{publishedBanner}</span>
          <button
            type="button"
            onClick={() => onNavigate('configurator')}
            className="text-on-surface underline whitespace-nowrap"
          >
            Abrir configurador
          </button>
        </div>
      )}

      {/* Pending Quote Approval Card (Visible on Mobile & Desktop) */}
      <section className="bg-surface-container-low border border-primary rounded p-gutter-md md:p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-label text-label-sm text-primary uppercase">
              COTIZACIÓN POR APROBAR • COT-2026-084
            </span>
            <span
              className={`px-gutter-sm py-gutter-xs rounded-sm font-label text-label-sm uppercase whitespace-nowrap ${
                isApproved ? 'bg-success text-on-success' : 'bg-warning text-on-warning'
              }`}
            >
              {isApproved ? 'Aprobada' : 'Pendiente'}
            </span>
          </div>
          <div className="flex flex-wrap items-baseline gap-gutter-md">
            <h2 className="font-title text-title-md md:text-title-lg text-on-surface">
              Fest Bebidas 2026
            </h2>
            <span className="font-label text-label-lg text-primary tabular-nums">
              {formatMoney(quoteTotalUsd, currency, true)}
            </span>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant">
            {placedCount} {placedCount === 1 ? 'módulo' : 'módulos'} en plano 10.0m × 8.0m • Cliente
            solicita montaje el 14 Nov.
          </p>
        </div>

        <div className="grid grid-cols-2 md:flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            disabled={isApproved}
            onClick={onApproveQuote}
            className={`py-gutter-sm px-gutter-lg bg-primary text-on-primary rounded font-label text-label-sm md:text-label-md uppercase whitespace-nowrap ${
              isApproved ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'
            }`}
          >
            {isApproved ? 'Aprobada' : 'Aprobar'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('approval')}
            className="py-gutter-sm px-gutter-lg bg-surface-container-high border border-outline-variant text-on-surface rounded text-center font-label text-label-sm md:text-label-md uppercase hover:border-primary whitespace-nowrap"
          >
            Ver detalle
          </button>
        </div>
      </section>

      {/* Main Split: Upload Form (4 cols) + Inventory Table (8 cols) */}
      <div className="grid grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start">
        {/* Left: Upload New Activation Form */}
        <section className="col-span-12 lg:col-span-4 bg-surface-container-low border border-outline-variant rounded p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between md:border-b md:border-outline-variant md:pb-gutter-md">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface uppercase">
                Subir nueva activación
              </h2>
              <p className="hidden md:block font-body text-body-sm text-on-surface-variant">
                Disponible al instante en catálogo y plano del cliente.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMobileFormOpen((prev) => !prev)}
              className="md:hidden px-gutter-md py-gutter-xs bg-surface-container-high border border-outline-variant rounded font-label text-label-sm text-primary uppercase whitespace-nowrap"
            >
              {mobileFormOpen ? 'Cerrar' : '+ Nueva'}
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className={`flex-col gap-gutter-md ${mobileFormOpen ? 'flex' : 'hidden md:flex'}`}
          >
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface uppercase">
                Nombre del módulo
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Arco de Bienvenida LED"
                className="w-full bg-surface-container-lowest border border-outline rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface uppercase">
                  Medidas (M)
                </span>
                <input
                  type="text"
                  required
                  value={dims}
                  onChange={(e) => setDims(e.target.value)}
                  placeholder="4.0m × 1.5m"
                  className="w-full bg-surface-container-lowest border border-outline rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-on-surface uppercase">
                  Tarifa (USD)
                </span>
                <input
                  type="number"
                  required
                  min={50}
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="1150"
                  className="w-full bg-surface-container-lowest border border-outline rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-on-surface uppercase">Categoría</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ActivationCategory)}
                className="w-full bg-surface-container-lowest border border-outline rounded px-gutter-md py-gutter-sm font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              >
                <option value="estructura">Estructura Stand</option>
                <option value="digital">Digital &amp; Gamer</option>
                <option value="degustacion">Barra &amp; Degustación</option>
              </select>
            </label>

            {/* Media & 3D Dropzone */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".glb,.gltf,image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setModelFileName(file.name);
              }}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="border border-dashed border-outline rounded p-gutter-md bg-surface-container-lowest flex flex-col items-center text-center gap-gutter-xs hover:border-primary transition-colors"
            >
              <span
                className="material-symbols-outlined text-primary text-headline-md"
                aria-hidden="true"
              >
                cloud_upload
              </span>
              <span className="font-label text-label-md text-on-surface uppercase truncate max-w-full">
                {modelFileName || 'Imágenes + Modelo 3D (.GLB)'}
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Genera huella 2D automática al subir malla 3D
              </span>
            </button>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-primary text-on-primary rounded font-label text-label-lg uppercase tracking-wider hover:opacity-90 transition-opacity duration-state-change whitespace-nowrap"
            >
              Publicar activación
            </button>
          </form>
        </section>

        {/* Right: Agency Inventory Table (Desktop) & Card List (Mobile) */}
        <section className="col-span-12 lg:col-span-8 flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-on-surface uppercase">
              <span className="md:hidden">Inventario activo</span>
              <span className="hidden md:inline">Activaciones cargadas</span>
            </h2>
            <span className="hidden md:inline font-label text-label-sm text-on-surface-variant uppercase">
              SINCRONIZADO CON CONFIGURADOR CLIENTE
            </span>
          </div>

          {/* Mobile Card List */}
          <div className="flex md:hidden flex-col gap-gutter-sm">
            {modules.map((mod) => (
              <button
                key={mod.id}
                type="button"
                onClick={() => onOpenDetail(mod.id)}
                className="bg-surface-container-low border border-outline-variant rounded p-gutter-md flex items-center justify-between gap-gutter-sm text-left hover:border-primary transition-colors"
              >
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <ResilientImage
                    src={mod.photo}
                    alt={mod.name}
                    className="w-12 h-10 object-cover rounded-sm border border-outline-variant shrink-0"
                    fallbackLabel={mod.code}
                  />
                  <div className="min-w-0">
                    <div className="font-title text-title-md text-on-surface truncate">
                      {mod.name}
                    </div>
                    <div className="font-label text-label-sm text-on-surface-variant tabular-nums">
                      {mod.dims} • {formatMoney(mod.price, currency)}
                    </div>
                  </div>
                </div>
                <span className="px-gutter-sm py-gutter-xs bg-success text-on-success rounded-sm font-label text-label-sm uppercase shrink-0">
                  2D/3D
                </span>
              </button>
            ))}
          </div>

          {/* Desktop Inventory Table */}
          <div className="hidden md:block w-full overflow-x-auto bg-surface-container-low border border-outline-variant rounded">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container border-b border-outline-variant">
                <tr>
                  <th scope="col" className="px-gutter-md py-gutter-sm">
                    <span className="font-label text-label-md text-on-surface-variant uppercase">
                      Activación
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm">
                    <span className="font-label text-label-md text-on-surface-variant uppercase">
                      Dimensiones
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm">
                    <span className="font-label text-label-md text-on-surface-variant uppercase">
                      Tarifa
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-md py-gutter-sm">
                    <span className="font-label text-label-md text-primary uppercase">
                      Estado 2D/3D
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {modules.map((mod) => (
                  <tr
                    key={mod.id}
                    onClick={() => onOpenDetail(mod.id)}
                    className="hover:bg-surface-container transition-colors duration-state-change cursor-pointer"
                  >
                    <td className="px-gutter-md py-gutter-md">
                      <div className="flex items-center gap-gutter-md">
                        <ResilientImage
                          src={mod.photo}
                          alt={mod.name}
                          className="w-12 h-9 object-cover rounded-sm border border-outline-variant shrink-0"
                          fallbackLabel={mod.code}
                        />
                        <div>
                          <div className="font-title text-title-md text-on-surface">{mod.name}</div>
                          <div className="font-label text-label-sm text-on-surface-variant uppercase">
                            {mod.code} • {mod.categoryLabel}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-gutter-md py-gutter-md font-label text-label-md text-on-surface-variant tabular-nums whitespace-nowrap">
                      {mod.dims}
                    </td>
                    <td className="px-gutter-md py-gutter-md font-label text-label-md text-on-surface tabular-nums whitespace-nowrap">
                      {formatMoney(mod.price, currency, true)}
                    </td>
                    <td className="px-gutter-md py-gutter-md">
                      <span className="px-gutter-sm py-gutter-xs bg-success text-on-success rounded-sm font-label text-label-sm uppercase whitespace-nowrap">
                        {mod.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
