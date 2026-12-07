import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  id: string;
  title: string;
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, meta, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("mt-10", className)}>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="text-[0.78rem] font-bold uppercase tracking-[0.22em]">{title}</h2>
        {meta ? (
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted">
            {meta}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
