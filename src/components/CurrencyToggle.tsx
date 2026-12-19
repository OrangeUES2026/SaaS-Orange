import type { Currency } from '../data/activations';

interface CurrencyToggleProps {
  currency: Currency;
  onChange: (currency: Currency) => void;
}

export function CurrencyToggle({ currency, onChange }: CurrencyToggleProps) {
  return (
    <div
      className="inline-flex border border-outline-variant rounded-sm overflow-hidden shrink-0"
      role="group"
      aria-label="Cambiar moneda"
    >
      <button
        type="button"
        onClick={() => onChange('USD')}
        className={`px-gutter-sm py-gutter-xs font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap ${
          currency === 'USD'
            ? 'bg-primary text-on-primary'
            : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
        }`}
      >
        USD
      </button>
      <button
        type="button"
        onClick={() => onChange('MXN')}
        className={`px-gutter-sm py-gutter-xs font-label text-label-sm uppercase transition-colors duration-state-change whitespace-nowrap ${
          currency === 'MXN'
            ? 'bg-primary text-on-primary'
            : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
        }`}
      >
        MXN
      </button>
    </div>
  );
}
