import benovseyi from '../assets/benovseyi.webp';
import kobalt from '../assets/kobalt.webp';
import sokolad from '../assets/sokolad.webp';
import xardal from '../assets/xardal.webp';
import zumrud from '../assets/zumrud.webp';

export interface Variant {
  name: string;
  image: string;
  /** Page background: centre and edge of the radial gradient. */
  background: readonly [centre: string, edge: string];
  /** Text colour on that background. */
  ink: string;
  /** Colour of the round swatch. */
  swatch: string;
  /** Prices in manat. */
  price: number;
  oldPrice: number;
}

export const VARIANTS = [
  { name: 'Kobalt', image: kobalt, background: ['#4f7df0', '#12308f'], ink: '#f5f8ff', swatch: '#1f4fe0', price: 139, oldPrice: 189 },
  { name: 'Xardal', image: xardal, background: ['#f8cd55', '#c98a0c'], ink: '#2b1d00', swatch: '#e3a008', price: 149, oldPrice: 199 },
  { name: 'Zümrüd', image: zumrud, background: ['#1f9e73', '#043d2d'], ink: '#f2fff9', swatch: '#0a9467', price: 149, oldPrice: 199 },
  { name: 'Bənövşəyi', image: benovseyi, background: ['#9a70e6', '#40208a'], ink: '#faf6ff', swatch: '#7239cf', price: 139, oldPrice: 189 },
  { name: 'Şokolad', image: sokolad, background: ['#a87a5e', '#47271a'], ink: '#fff8f3', swatch: '#70432c', price: 129, oldPrice: 179 },
] as const satisfies readonly Variant[];

export const SIZES = ['S', 'M', 'L', 'XL'] as const;
export type Size = (typeof SIZES)[number];

export const formatPrice = (amount: number) => `${amount}\u00a0₼`;

export const discountPercent = ({ price, oldPrice }: Pick<Variant, 'price' | 'oldPrice'>) =>
  Math.round((1 - price / oldPrice) * 100);
