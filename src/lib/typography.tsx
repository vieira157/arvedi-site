/**
 * Mantém palavras compostas com hífen ("óleo-dinâmica", "Ano-base", "CO-01") inteiras na
 * mesma linha, sem alterar o texto (a leitura e a busca continuam iguais).
 */
export function keepHyphenatedWords(text: string): React.ReactNode {
  const parts = text.split(/(\S+-\S+)/);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
