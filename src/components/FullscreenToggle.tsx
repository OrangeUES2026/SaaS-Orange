import { useEffect, useState } from 'react';

interface FullscreenToggleProps {
  liftOnMobile?: boolean;
}

export function FullscreenToggle({ liftOnMobile = false }: FullscreenToggleProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [blockedHint, setBlockedHint] = useState(false);

  useEffect(() => {
    const handleChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      if (document.fullscreenElement) {
        setBlockedHint(false);
      }
    };
    document.addEventListener('fullscreenchange', handleChange);
    return () => document.removeEventListener('fullscreenchange', handleChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        return;
      }
      const el = document.documentElement;
      if (!el.requestFullscreen) {
        setBlockedHint(true);
        window.setTimeout(() => setBlockedHint(false), 5000);
        return;
      }
      await el.requestFullscreen();
    } catch {
      setBlockedHint(true);
      window.setTimeout(() => setBlockedHint(false), 5000);
    }
  };

  return (
    <div
      className={`fixed right-4 z-40 flex flex-col items-end gap-gutter-xs no-print ${
        liftOnMobile ? 'bottom-20 md:bottom-4' : 'bottom-4'
      }`}
    >
      {blockedHint && (
        <div className="max-w-xs bg-surface-container-high border border-primary rounded px-gutter-md py-gutter-sm text-right shadow-sm">
          <p className="font-body text-body-sm text-on-surface">
            La vista previa integrada bloquea pantalla completa. Abre la app en una pestaña nueva y
            pulsa <span className="font-label text-primary">F11</span> (o{' '}
            <span className="font-label text-primary">⌃⌘F</span> en Mac).
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={toggleFullscreen}
        title={isFullscreen ? 'Salir de pantalla completa' : 'Ver en pantalla completa'}
        aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Ver en pantalla completa'}
        className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-surface-container-low/95 backdrop-blur-sm border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary rounded font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          {isFullscreen ? 'fullscreen_exit' : 'fullscreen'}
        </span>
        <span className="hidden sm:inline">
          {isFullscreen ? 'Salir' : 'Pantalla completa'}
        </span>
      </button>
    </div>
  );
}
