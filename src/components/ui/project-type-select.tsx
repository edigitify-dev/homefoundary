import type { ComponentPropsWithoutRef } from "react";

import { services } from "@/config/homepage";
import { cn } from "@/lib/utils";

import styles from "./project-type-select.module.css";

type ProjectTypeSelectProps = Omit<ComponentPropsWithoutRef<"select">, "children"> & {
  emptyLabel: string;
};

export function ProjectTypeSelect({ className, emptyLabel, ...props }: ProjectTypeSelectProps) {
  return (
    <span className="group relative block min-w-0">
      <select
        {...props}
        className={cn(
          "block h-11 w-full min-w-0 cursor-pointer appearance-none truncate rounded-sm border border-[#c6b6a2] bg-[#fffcf7] pr-12 pl-3.5 text-base font-medium text-espresso transition-colors hover:border-bronze focus:border-bronze sm:text-sm",
          styles.select,
          className,
        )}
      >
        <option value="">{emptyLabel}</option>
        {services.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
      </select>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-1 right-1 grid w-9 place-items-center rounded-xs bg-surface/75 text-espresso transition-colors group-hover:bg-surface group-focus-within:bg-surface">
        <svg viewBox="0 0 20 20" fill="none" className="size-4 group-has-[:open]:rotate-180 motion-safe:transition-transform">
          <path d="m5.5 8 4.5 4.5L14.5 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  );
}
