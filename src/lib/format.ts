/** 2081639 → "2,1 MB"; 425713 → "416 KB". */
export function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toLocaleString("pt-BR", { maximumFractionDigits: 1, minimumFractionDigits: 1 })} MB`;
  }
  return `${Math.round(bytes / 1024).toLocaleString("pt-BR")} KB`;
}

/** "2028-04-28" → "28/04/2028". Mantém outros formatos (ex.: "Ano-base 2025"). */
export function formatDate(value: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  return m ? `${m[3]}/${m[2]}/${m[1]}` : value;
}
