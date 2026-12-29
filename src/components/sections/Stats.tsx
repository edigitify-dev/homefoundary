import { stats } from "@/config/homepage";

export function Stats() {
  return (
    <section aria-label="Home Foundryy in numbers" className="bg-ivory pt-4 sm:pt-8">
      <div className="site-shell">
        <dl className="grid grid-cols-2 overflow-hidden rounded-lg border border-line bg-surface/35 md:grid-cols-4">
          {stats.map(({ label, value, prefix, suffix }, index) => (
            <div key={label} data-reveal="card" data-reveal-delay={index || undefined} className="grid min-w-0 content-start gap-3 border-line px-4 py-6 even:border-l nth-[n+3]:border-t sm:px-6 sm:py-8 md:border-l md:first:border-l-0 md:nth-[n+3]:border-t-0 lg:px-9 lg:py-10">
              <dt data-reveal-detail="" className="row-start-2 max-w-48 text-xs leading-relaxed text-ink-soft sm:text-sm">{label}</dt>
              <dd data-reveal-metric="" className="row-start-1 overflow-hidden pb-1 font-display text-[clamp(2.9rem,5vw,5rem)] font-normal leading-none tracking-[-0.045em] text-espresso">
                <span className="block">{prefix}{value.toLocaleString("en-IN")}{suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
