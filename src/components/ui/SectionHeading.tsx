import { cn } from "@/lib/cn";

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  className,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-[var(--size-text-max)]", className)}>
      {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
      <h2 id={id} className="heading-2">
        {title}
      </h2>
      {intro ? <p className="text-ink-muted mt-4">{intro}</p> : null}
    </div>
  );
}
