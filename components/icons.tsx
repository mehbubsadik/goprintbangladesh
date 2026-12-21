import type { ReactNode } from "react";

type P = { className?: string };
const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function BoxIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M24 6 8 14v20l16 8 16-8V14L24 6Z" />
      <path d="M8 14l16 8 16-8M24 22v20" />
    </svg>
  );
}
export function BagIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M10 16h28l-2 26H12L10 16Z" />
      <path d="M17 16v-3a7 7 0 0 1 14 0v3" />
    </svg>
  );
}
export function LabelIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <path d="M6 24 24 6h16v16L22 40 6 24Z" />
      <circle cx="32" cy="14" r="2.5" />
    </svg>
  );
}
export function StationeryIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <rect x="9" y="6" width="26" height="36" rx="3" />
      <path d="M15 15h14M15 22h14M15 29h8" />
      <path d="m36 30 6-6 3 3-6 6-4 1 1-4Z" />
    </svg>
  );
}
export function GiftIcon({ className }: P) {
  return (
    <svg {...base} className={className}>
      <rect x="7" y="19" width="34" height="22" rx="2" />
      <path d="M5 13h38v6H5zM24 13v28" />
      <path d="M24 13c-5 0-9-2-9-5s5-3 9 5Zm0 0c5 0 9-2 9-5s-5-3-9 5Z" />
    </svg>
  );
}
export function ArrowIcon({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
export function WhatsAppIcon({ className }: P) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden>
      <path d="M16.01 3C9.4 3 4.03 8.36 4.03 14.96c0 2.1.55 4.15 1.6 5.96L4 28l7.25-1.9a11.95 11.95 0 0 0 4.76 1h.01c6.6 0 11.97-5.37 11.97-11.97C27.99 8.36 22.62 3 16.01 3Zm0 21.9h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-4.3 1.13 1.15-4.2-.24-.38a9.9 9.9 0 0 1-1.52-5.3c0-5.47 4.46-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.85 9.85 0 0 1 2.9 7.02c0 5.47-4.46 9.93-9.92 9.93Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export const categoryIcons: Record<string, (p: P) => ReactNode> = {
  box: BoxIcon,
  "shopping-bag": BagIcon,
  "label-sticker": LabelIcon,
  stationery: StationeryIcon,
  "corporate-gifts": GiftIcon,
};
