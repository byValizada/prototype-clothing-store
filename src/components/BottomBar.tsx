import { ChevronLeftIcon, ChevronRightIcon } from './icons';

interface BottomBarProps {
  name: string;
  selected: number;
  total: number;
  /** Autoplay is counting down to the next colour. */
  playing: boolean;
  /** Changes whenever the countdown starts again. */
  cycle: number;
  onPrevious: () => void;
  onNext: () => void;
}

const pad = (n: number) => String(n).padStart(2, '0');

export const BottomBar = ({ name, selected, total, playing, cycle, onPrevious, onNext }: BottomBarProps) => (
  <footer className="bottom">
    <div className="arrows rise d5">
      <button type="button" aria-label="Əvvəlki rəng" onClick={onPrevious}>
        <ChevronLeftIcon />
      </button>
      <button type="button" aria-label="Növbəti rəng" onClick={onNext}>
        <ChevronRightIcon />
      </button>
    </div>
    <p className="motto rise d5">
      Soyuq səhərlər üçün yaradıldı,
      <br />
      Valizada imzası ilə.
    </p>
    <div className="count rise d5" aria-live="polite">
      <span className="count-name">{name}</span>
      <div className="count-row">
        <b>{pad(selected + 1)}</b>
        <span className="timebar" aria-hidden="true">
          {/* A new key restarts the fill animation. */}
          <i key={cycle} className={playing ? 'run' : undefined} />
        </span>
        <span>{pad(total)}</span>
      </div>
    </div>
  </footer>
);
