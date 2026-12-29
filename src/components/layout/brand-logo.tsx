import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label={`${siteConfig.name} — ${siteConfig.tagline}`}
      className={cn("block aspect-[706/109] bg-current", className)}
      style={{ mask: "url('/home-foundryy.svg') center / contain no-repeat" }}
    />
  );
}
