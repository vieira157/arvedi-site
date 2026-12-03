export function SkipLink() {
  return (
    <a
      href="#conteudo"
      className="sr-only-focusable bg-bg-inverse text-ink-inverse fixed top-2 left-2 z-[var(--z-skip-link)] rounded-[var(--radius-control)] px-4 py-3 font-semibold underline"
    >
      Pular para o conteúdo
    </a>
  );
}
