import { BagIcon, SearchIcon } from './icons';

const LINKS = ['Gödəkçələr', 'Kolleksiya', 'Haqqımızda', 'Əlaqə'];

export const Navbar = () => (
  <header className="nav">
    <a href="#" className="logo rise" aria-label="byvalizada, ana səhifə">
      <i>V</i>byvalizada
    </a>
    <nav className="links rise d1" aria-label="Əsas menyu">
      {LINKS.map((label, i) => (
        <a key={label} href="#" aria-current={i === 0 ? 'page' : undefined}>
          {label}
        </a>
      ))}
    </nav>
    <div className="tools rise d2">
      <button type="button" className="icon-btn" aria-label="Axtar">
        <SearchIcon />
      </button>
      <button type="button" className="icon-btn bag" aria-label="Səbət, 2 məhsul">
        <BagIcon />
        <b>2</b>
      </button>
    </div>
  </header>
);
