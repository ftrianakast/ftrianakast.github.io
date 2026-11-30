/**
 * Splits a heading so its last word can be set as an italic accent.
 * "Acerca de Mí" -> { title: "Acerca de", accent: "Mí" }
 * Single-word headings are returned unchanged.
 */
export function splitTitle(text: string): { title: string; accent?: string } {
  const words = text.trim().split(/\s+/);
  if (words.length < 2) return { title: text };
  const accent = words.pop() as string;
  return { title: words.join(' '), accent };
}
