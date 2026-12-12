import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const Icon = ({ size, children, ...rest }: IconProps & { size: 14 | 20 }) => (
  <svg viewBox={`0 0 ${size} ${size}`} fill="none" stroke="currentColor" aria-hidden="true" {...rest}>
    {children}
  </svg>
);

export const SearchIcon = () => (
  <Icon size={20} strokeWidth={1.6} strokeLinecap="round">
    <circle cx="9" cy="9" r="6" />
    <path d="m13.5 13.5 4 4" />
  </Icon>
);

export const BagIcon = () => (
  <Icon size={20} strokeWidth={1.6} strokeLinejoin="round">
    <path d="M4 7h12l-1 10H5z" />
    <path d="M7.5 7V5.5a2.5 2.5 0 0 1 5 0V7" strokeLinecap="round" />
  </Icon>
);

export const SnowIcon = () => (
  <Icon size={14} strokeWidth={1.5} strokeLinecap="round">
    <path d="M7 1.5v11M2.2 4.2l9.6 5.6M2.2 9.8l9.6-5.6" />
  </Icon>
);

export const DropIcon = () => (
  <Icon size={14} strokeWidth={1.5} strokeLinejoin="round">
    <path d="M7 1.8C5 4.6 3.6 6.6 3.6 8.4a3.4 3.4 0 0 0 6.8 0C10.4 6.6 9 4.6 7 1.8z" />
  </Icon>
);

export const LeafIcon = () => (
  <Icon size={14} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 9.5c1.8-4.6 5-7 9-7-.3 4.4-3 7.6-7.4 8.2M2.5 11.5l3.6-3.6" />
  </Icon>
);

export const ArrowIcon = () => (
  <Icon size={14} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 7h8M7.5 3.5 11 7l-3.5 3.5" />
  </Icon>
);

export const ChevronLeftIcon = () => (
  <Icon size={14} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 3 4.5 7l4 4" />
  </Icon>
);

export const ChevronRightIcon = () => (
  <Icon size={14} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5.5 3l4 4-4 4" />
  </Icon>
);
