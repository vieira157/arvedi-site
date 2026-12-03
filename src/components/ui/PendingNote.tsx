import { isDemo } from "@/config/site";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/**
 * Aviso de conteúdo pendente. Só aparece no modo demo; no modo público não renderiza nada.
 * Use `always` apenas para avisos que o requisito exige também no público (ex.: escopo NBR).
 */
export function PendingNote({
  children,
  always = false,
  className,
}: {
  children: React.ReactNode;
  always?: boolean;
  className?: string;
}) {
  if (!isDemo && !always) return null;
  return (
    <p
      className={cn(
        "text-caption bg-warning-surface text-warning inline-flex items-start gap-1.5 rounded-[var(--radius-tag)] px-2 py-1 font-medium",
        className,
      )}
      data-pending="true"
    >
      <Icon name="warning" size={16} className="mt-0.5" />
      <span>{children}</span>
    </p>
  );
}
