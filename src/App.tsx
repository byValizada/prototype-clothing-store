import { useEffect, useEffectEvent, useState, type CSSProperties } from 'react';
import { BottomBar } from './components/BottomBar';
import { BuyPanel } from './components/BuyPanel';
import { Navbar } from './components/Navbar';
import { Orbit } from './components/Orbit';
import { Story } from './components/Story';
import { VARIANTS } from './data/variants';
import { useAutoplay } from './hooks/useAutoplay';
import { useMediaQuery } from './hooks/useMediaQuery';
import { useOrbit, type Direction } from './hooks/useOrbit';
import { usePageVisible } from './hooks/usePageVisible';

export function App() {
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const pageVisible = usePageVisible();
  const [hovered, setHovered] = useState(false);

  const { ringRef, index, turnTo, turnBy } = useOrbit(VARIANTS.length, reducedMotion);
  const playing = pageVisible && !hovered && !reducedMotion;
  const { cycle, restart } = useAutoplay(playing, () => turnBy(1));

  const select = (next: number) => {
    turnTo(next);
    restart();
  };
  const step = (direction: Direction) => {
    turnBy(direction);
    restart();
  };

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  });
  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyDown(event);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);

  const variant = VARIANTS[index] ?? VARIANTS[0];
  const colours = {
    '--bg-a': variant.background[0],
    '--bg-b': variant.background[1],
    '--ink': variant.ink,
  } as CSSProperties;

  return (
    <div className="stage" style={colours} onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)}>
      <div className="grain" />
      <Navbar />
      <main className="main">
        <Story />
        <Orbit ringRef={ringRef} variants={VARIANTS} selected={index} onSelect={select} />
        <BuyPanel variants={VARIANTS} variant={variant} selected={index} onSelect={select} />
      </main>
      <BottomBar
        name={variant.name}
        selected={index}
        total={VARIANTS.length}
        playing={playing}
        cycle={cycle}
        onPrevious={() => step(-1)}
        onNext={() => step(1)}
      />
    </div>
  );
}
