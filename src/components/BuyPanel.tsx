import { useState, type CSSProperties } from 'react';
import { discountPercent, formatPrice, SIZES, type Size, type Variant } from '../data/variants';

interface BuyPanelProps {
  variants: readonly Variant[];
  variant: Variant;
  selected: number;
  onSelect: (index: number) => void;
}

export function BuyPanel({ variants, variant, selected, onSelect }: BuyPanelProps) {
  const [size, setSize] = useState<Size>('M');

  return (
    <aside className="right rise d4" aria-label="Qiymət və ölçü">
      <div className="price-row">
        <span className="price">{formatPrice(variant.price)}</span>
        <span className="was">{formatPrice(variant.oldPrice)}</span>
        <span className="save">{`${discountPercent(variant)}% endirim`}</span>
      </div>
      <div className="pick pick-size">
        <span className="size-label">Ölçünü seç</span>
        <div className="sizes">
          {SIZES.map((option) => (
            <button key={option} type="button" aria-pressed={option === size} onClick={() => setSize(option)}>
              {option}
            </button>
          ))}
        </div>
      </div>
      <div className="pick pick-colour">
        <span className="size-label">
          Rəng · <b>{variant.name}</b>
        </span>
        <div className="swatches" role="radiogroup" aria-label="Rəng">
          {variants.map(({ name, swatch }, i) => (
            <button
              key={name}
              type="button"
              role="radio"
              aria-label={name}
              aria-checked={i === selected}
              style={{ '--sw': swatch } as CSSProperties}
              onClick={() => onSelect(i)}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}
