import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_MODULES,
  DEFAULT_NOTES,
  DEFAULT_PLACED,
  computeQuoteTotals,
  type ActivationModule,
  type AppView,
  type Currency,
  type PlacedModule,
  type ProductionNote,
  type QuoteStatus,
} from './data/activations';
import { AppHeader } from './components/AppHeader';
import { FullscreenToggle } from './components/FullscreenToggle';
import { LandingView } from './views/LandingView';
import { CatalogView } from './views/CatalogView';
import { DetailView } from './views/DetailView';
import { ConfiguratorView } from './views/ConfiguratorView';
import { ApprovalView } from './views/ApprovalView';
import { AgencyView } from './views/AgencyView';

const STORAGE_KEY = 'orange_marketing_studio_v1';

interface PersistedState {
  modules: ActivationModule[];
  placed: PlacedModule[];
  quoteStatus: QuoteStatus;
  notes: ProductionNote[];
  currency: Currency;
}

function loadPersistedState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        modules: DEFAULT_MODULES,
        placed: DEFAULT_PLACED,
        quoteStatus: 'review',
        notes: DEFAULT_NOTES,
        currency: 'USD',
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      modules: Array.isArray(parsed.modules) && parsed.modules.length > 0 ? parsed.modules : DEFAULT_MODULES,
      placed: Array.isArray(parsed.placed) ? parsed.placed : DEFAULT_PLACED,
      quoteStatus: parsed.quoteStatus === 'approved' ? 'approved' : 'review',
      notes: Array.isArray(parsed.notes) && parsed.notes.length > 0 ? parsed.notes : DEFAULT_NOTES,
      currency: parsed.currency === 'MXN' ? 'MXN' : 'USD',
    };
  } catch {
    return {
      modules: DEFAULT_MODULES,
      placed: DEFAULT_PLACED,
      quoteStatus: 'review',
      notes: DEFAULT_NOTES,
      currency: 'USD',
    };
  }
}

export default function App() {
  const [initial] = useState<PersistedState>(() => loadPersistedState());
  const [view, setView] = useState<AppView>('landing');
  const [modules, setModules] = useState<ActivationModule[]>(initial.modules);
  const [placed, setPlaced] = useState<PlacedModule[]>(initial.placed);
  const [selectedDetailId, setSelectedDetailId] = useState<string>(initial.modules[0]?.id ?? 'stand-isla');
  const [selectedInstanceId, setSelectedInstanceId] = useState<number | null>(
    initial.placed[0]?.instanceId ?? null
  );
  const [currency, setCurrency] = useState<Currency>(initial.currency);
  const [quoteStatus, setQuoteStatus] = useState<QuoteStatus>(initial.quoteStatus);
  const [notes, setNotes] = useState<ProductionNote[]>(initial.notes);

  const persistAll = useCallback(
    (next: PersistedState) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
    },
    []
  );

  useEffect(() => {
    persistAll({ modules, placed, quoteStatus, notes, currency });
  }, [modules, placed, quoteStatus, notes, currency, persistAll]);

  const { total: quoteTotalUsd } = useMemo(() => computeQuoteTotals(placed), [placed]);

  const handleNavigate = useCallback((nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleOpenDetail = useCallback((moduleId: string) => {
    setSelectedDetailId(moduleId);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleAddModuleToPlan = useCallback(
    (mod: ActivationModule, x?: number, y?: number) => {
      const nextId =
        placed.reduce((max, item) => Math.max(max, item.instanceId), 0) + 1;
      const offset = ((placed.length % 5) * 6) % 30;
      const newItem: PlacedModule = {
        instanceId: nextId,
        moduleId: mod.id,
        code: mod.code,
        name: mod.name,
        agency: mod.agency,
        dims: mod.dims,
        price: mod.price,
        x: x ?? Math.min(60, 16 + offset),
        y: y ?? Math.min(60, 20 + offset),
        w: mod.gridW,
        h: mod.gridH,
        rot: 0,
      };
      setPlaced((prev) => [...prev, newItem]);
      setSelectedInstanceId(nextId);
      setQuoteStatus('review');
    },
    [placed]
  );

  const handleAddFromCatalogOrDetail = useCallback(
    (mod: ActivationModule) => {
      handleAddModuleToPlan(mod);
      setView('configurator');
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    [handleAddModuleToPlan]
  );

  const handleMoveModule = useCallback((instanceId: number, x: number, y: number) => {
    setPlaced((prev) =>
      prev.map((item) => (item.instanceId === instanceId ? { ...item, x, y } : item))
    );
  }, []);

  const handleRotateSelected = useCallback(() => {
    if (selectedInstanceId === null) return;
    setPlaced((prev) =>
      prev.map((item) =>
        item.instanceId === selectedInstanceId
          ? { ...item, rot: (item.rot + 90) % 360 }
          : item
      )
    );
  }, [selectedInstanceId]);

  const handleDeleteSelected = useCallback(() => {
    if (selectedInstanceId === null) return;
    setPlaced((prev) => {
      const remaining = prev.filter((item) => item.instanceId !== selectedInstanceId);
      setSelectedInstanceId(remaining.length > 0 ? remaining[0].instanceId : null);
      return remaining;
    });
    setQuoteStatus('review');
  }, [selectedInstanceId]);

  const handlePublishModule = useCallback((newMod: ActivationModule) => {
    setModules((prev) => [newMod, ...prev]);
  }, []);

  const handleApproveQuote = useCallback(() => {
    setQuoteStatus('approved');
    setNotes((prev) => [
      {
        id: `note-${Date.now()}`,
        author: 'Vértice BTL',
        time: 'Ahora',
        text: 'Cotización aprobada y liberada para orden de producción y montaje.',
      },
      ...prev,
    ]);
  }, []);

  const handleAddNote = useCallback((text: string) => {
    setNotes((prev) => [
      {
        id: `note-${Date.now()}`,
        author: 'Equipo Cliente',
        time: 'Ahora',
        text,
      },
      ...prev,
    ]);
  }, []);

  const handleSaveDraft = useCallback(() => {
    persistAll({ modules, placed, quoteStatus, notes, currency });
  }, [modules, placed, quoteStatus, notes, currency, persistAll]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <AppHeader view={view} onNavigate={handleNavigate} quoteStatus={quoteStatus} />

      {view === 'landing' && (
        <LandingView
          onNavigate={handleNavigate}
          quoteTotalUsd={quoteTotalUsd}
          currency={currency}
          placedCount={placed.length}
        />
      )}

      {view === 'catalog' && (
        <CatalogView
          modules={modules}
          placedCount={placed.length}
          quoteTotalUsd={quoteTotalUsd}
          currency={currency}
          onCurrencyChange={setCurrency}
          onOpenDetail={handleOpenDetail}
          onAddToPlan={handleAddFromCatalogOrDetail}
          onNavigate={handleNavigate}
        />
      )}

      {view === 'detail' && (
        <DetailView
          modules={modules}
          selectedModuleId={selectedDetailId}
          onSelectModule={setSelectedDetailId}
          currency={currency}
          onCurrencyChange={setCurrency}
          onAddToPlan={handleAddFromCatalogOrDetail}
          onNavigate={handleNavigate}
        />
      )}

      {view === 'configurator' && (
        <ConfiguratorView
          modules={modules}
          placed={placed}
          selectedInstanceId={selectedInstanceId}
          onSelectInstance={setSelectedInstanceId}
          onAddModule={handleAddModuleToPlan}
          onMoveModule={handleMoveModule}
          onRotateSelected={handleRotateSelected}
          onDeleteSelected={handleDeleteSelected}
          currency={currency}
          onCurrencyChange={setCurrency}
          onSaveDraft={handleSaveDraft}
          onNavigate={handleNavigate}
        />
      )}

      {view === 'approval' && (
        <ApprovalView
          placed={placed}
          currency={currency}
          onCurrencyChange={setCurrency}
          quoteStatus={quoteStatus}
          onApproveQuote={handleApproveQuote}
          notes={notes}
          onAddNote={handleAddNote}
          onNavigate={handleNavigate}
        />
      )}

      {view === 'agency' && (
        <AgencyView
          modules={modules}
          onPublishModule={handlePublishModule}
          onOpenDetail={handleOpenDetail}
          quoteTotalUsd={quoteTotalUsd}
          placedCount={placed.length}
          quoteStatus={quoteStatus}
          onApproveQuote={handleApproveQuote}
          currency={currency}
          onCurrencyChange={setCurrency}
          onNavigate={handleNavigate}
        />
      )}

      <FullscreenToggle liftOnMobile={view === 'configurator' || view === 'detail'} />
    </div>
  );
}
