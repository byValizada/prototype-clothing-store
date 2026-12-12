import { ArrowIcon, DropIcon, LeafIcon, SnowIcon } from './icons';

export const Story = () => (
  <section className="left">
    <span className="tag rise d2">Qısa puf gödəkçə · Qış 26</span>
    {/* The space between the lines matters: short screens show the headline on one line. */}
    <h1 className="rise d3">
      <span>Soyuğa</span> <span>meydan oxu</span>
    </h1>
    <ul className="feats rise d4" aria-label="Xüsusiyyətlər">
      <li>
        <SnowIcon />
        700 FP tük
      </li>
      <li>
        <DropIcon />
        Su itələyir
      </li>
      <li>
        <LeafIcon />
        Təkrar emal
      </li>
    </ul>
    <a href="#" className="cta rise d5">
      Sifariş et
      <span>
        <ArrowIcon />
      </span>
    </a>
  </section>
);
