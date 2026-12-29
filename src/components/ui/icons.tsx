import type { SVGProps } from "react";

import type { FeatureItem } from "@/types";

const icons: Record<FeatureItem["icon"], (props: SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  compass: (props) => (
    <svg viewBox="0 0 40 40" fill="none" {...props}>
      <circle cx="20" cy="20" r="17" strokeWidth="1.2" />
      <path d="M26 14L17 17L14 26L23 23L26 14Z" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="20" cy="20" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  ),
  key: (props) => (
    <svg viewBox="0 0 40 40" fill="none" {...props}>
      <circle cx="13" cy="20" r="6" strokeWidth="1.2" />
      <path d="M19 20H32M26 20V16M29.5 20V17" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  shield: (props) => (
    <svg viewBox="0 0 40 40" fill="none" {...props}>
      <path
        d="M20 6L32 10.5V19C32 26.5 27 31.5 20 34C13 31.5 8 26.5 8 19V10.5L20 6Z"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M14.5 20L18.5 24L26 15.5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  handshake: (props) => (
    <svg viewBox="0 0 40 40" fill="none" {...props}>
      <circle cx="16" cy="20" r="9" strokeWidth="1.2" />
      <circle cx="26" cy="20" r="9" strokeWidth="1.2" />
    </svg>
  ),
};

export function Icon({
  name,
  className,
}: {
  name: FeatureItem["icon"];
  className?: string;
}) {
  const Component = icons[name];
  return <Component aria-hidden="true" stroke="currentColor" className={className} />;
}

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
