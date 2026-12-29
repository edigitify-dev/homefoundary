import { stats } from "@/config/homepage";

export function Stats() {
  return (
    <section aria-label="Home Foundryy in numbers" className="bg-ivory">
      <div className="site-shell">
        <dl className="grid grid-cols-2 gap-x-5 border-y border-line md:grid-cols-4 md:gap-x-0">
          {stats.map(({ label, value, prefix, suffix }, index) => (
            <div key={label} data-reveal="card" data-reveal-delay={index || undefined} className="grid content-start gap-2 border-line py-5 nth-[n+3]:border-t sm:gap-3 sm:py-7 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0 md:nth-[n+3]:border-t-0 lg:px-8">
              <dt data-reveal-detail="" className="row-start-2 max-w-48 text-xs leading-relaxed text-ink-soft sm:text-sm">{label}</dt>
              <dd data-reveal-layer="" className="row-start-1 font-display text-[clamp(2.2rem,4vw,3.6rem)] font-bold leading-none tracking-tight">
                {prefix}{value.toLocaleString("en-IN")}{suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
