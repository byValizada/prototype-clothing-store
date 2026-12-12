import { useCallback, useLayoutEffect, useRef, useState, type RefObject } from 'react';

/** Same query as the one-column layout in style.css. */
const COMPACT_QUERY = '(max-width:1000px), (max-width:1100px) and (orientation:portrait)';

export type Direction = 1 | -1;

const mod = (value: number, n: number) => ((value % n) + n) % n;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Stands every jacket on the ring. `position` is measured in colours: 1.5 is half way between the second and the third. */
function placeJackets(ring: HTMLElement, position: number) {
  const jackets = [...ring.children] as HTMLElement[];
  const first = jackets[0];
  if (!first) return;

  const width = ring.clientWidth;
  const height = ring.clientHeight;
  const viewport = window.innerWidth;
  // A tighter ring on narrow screens and mid-size laptops, so the back jackets never touch the text,
  // and never wider than the jacket itself allows, so a small jacket keeps its neighbours close.
  const spread = window.matchMedia(COMPACT_QUERY).matches ? 0.4 : viewport < 1400 ? 0.37 : viewport < 1600 ? 0.42 : 0.4;
  const radius = Math.min(width * spread, first.offsetWidth * 0.75);
  const step = 360 / jackets.length;

  jackets.forEach((jacket, i) => {
    let angle = ((i - position) * -step) % 360;
    if (angle > 180) angle -= 360;
    if (angle < -180) angle += 360;
    const radians = (angle * Math.PI) / 180;
    const depth = (Math.cos(radians) + 1) / 2; // 1 at the front, 0 at the very back
    const scale = 0.24 + 0.76 * Math.pow(depth, 3.2);
    const x = Math.sin(radians) * radius;
    const y = (1 - depth) * height * 0.22; // smaller jackets sit a little lower, like standing further away

    jacket.style.transform = `translate(${x.toFixed(1)}px, calc(-50% + ${y.toFixed(1)}px)) scale(${scale.toFixed(3)})`;
    jacket.style.zIndex = String(Math.round(depth * 100));
    // The two at the very back stay hidden; they only appear while the ring turns.
    jacket.style.opacity = Math.min(1, Math.max(0, (depth - 0.12) * 3)).toFixed(3);
    jacket.style.filter = `brightness(${(0.78 + 0.22 * depth).toFixed(3)}) drop-shadow(0 ${Math.round(10 + 20 * depth)}px ${Math.round(14 + 26 * depth)}px rgba(0,0,0,${(0.18 + 0.12 * depth).toFixed(2)}))`;
    jacket.classList.toggle('front', depth > 0.99);
    jacket.classList.toggle('away', depth < 0.3); // hidden at the back: not clickable
  });
}

interface Orbit {
  /** Goes on the element whose direct children are the jackets. */
  ringRef: RefObject<HTMLDivElement | null>;
  /** The chosen colour. It changes as soon as a turn starts. */
  index: number;
  /** Turns the ring to a colour the short way round. */
  turnTo: (index: number) => void;
  /** Turns the ring by one colour. */
  turnBy: (direction: Direction) => void;
}

/**
 * The ring of jackets. The turn runs on requestAnimationFrame and writes straight to the DOM,
 * so React renders once per colour change and not sixty times a second.
 */
export function useOrbit(count: number, reducedMotion: boolean): Orbit {
  const ringRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const target = useRef(0);
  const position = useRef(0);
  const frame = useRef(0); // 0 while the ring stands still

  const place = useCallback(() => {
    if (ringRef.current) placeJackets(ringRef.current, position.current);
  }, []);

  useLayoutEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    place();
    const observer = new ResizeObserver(place);
    observer.observe(ring);
    return () => {
      observer.disconnect();
      // Unmounted in the middle of a turn: finish it at once.
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      position.current = target.current;
    };
  }, [place]);

  const turn = useCallback(
    (delta: number) => {
      if (delta === 0 || frame.current) return;
      const from = position.current;
      const to = from + delta;
      target.current = to;
      setIndex(mod(to, count));

      if (reducedMotion) {
        position.current = to;
        place();
        return;
      }

      const start = performance.now();
      const duration = 1000 + 180 * (Math.abs(delta) - 1);
      const tick = (now: number) => {
        const progress = Math.min(1, Math.max(0, (now - start) / duration));
        position.current = from + (to - from) * easeInOut(progress);
        place();
        frame.current = progress < 1 ? requestAnimationFrame(tick) : 0;
      };
      frame.current = requestAnimationFrame(tick);
    },
    [count, place, reducedMotion],
  );

  const turnTo = useCallback(
    (next: number) => {
      const half = Math.floor(count / 2);
      turn(mod(next - mod(target.current, count) + half, count) - half);
    },
    [count, turn],
  );

  return { ringRef, index, turnTo, turnBy: turn };
}
