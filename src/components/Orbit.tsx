import type { RefObject } from 'react';
import type { Variant } from '../data/variants';

interface OrbitProps {
  ringRef: RefObject<HTMLDivElement | null>;
  variants: readonly Variant[];
  selected: number;
  onSelect: (index: number) => void;
}

/** useOrbit positions the direct children of the ring and sets their `front` and `away` classes. */
export const Orbit = ({ ringRef, variants, selected, onSelect }: OrbitProps) => (
  <div className="product rise d2">
    <div className="orbit" ref={ringRef}>
      {variants.map((variant, i) => (
        <div key={variant.name} className="orb" aria-hidden={i !== selected}>
          <div className="orb-in">
            <img
              className="jacket"
              src={variant.image}
              alt={`Qısa puf gödəkçə, rəng: ${variant.name}`}
              width={900}
              height={900}
              draggable={false}
              decoding="async"
            />
            {/* Has the outline of the jacket, so a click on the empty space around it does nothing.
                Keyboard users have the swatches, the arrow buttons and the arrow keys. */}
            <div className="hit" onClick={() => onSelect(i)} />
          </div>
        </div>
      ))}
    </div>
    <div className="shadow" />
  </div>
);
