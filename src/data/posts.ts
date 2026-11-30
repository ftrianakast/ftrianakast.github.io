export type Lang = 'es' | 'en' | 'de';

export interface Post {
  url: string;
  pubDate: Date;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
}

/** Substack posts shown on the Blog and Music pages. Newest first. */
export const posts: Post[] = [
  {
    url: 'https://felipetriana.substack.com/p/mi-aldea-no-me-olvida',
    pubDate: new Date('2026-02-10'),
    title: {
      es: 'Mi aldea no me olvida',
      en: 'My Village Does Not Forget Me',
      de: 'Mein Dorf vergisst mich nicht',
    },
    description: {
      es: 'Reflexiones sobre la música tradicional colombiana y sus raíces en los Montes de María, los Llanos Orientales y más allá.',
      en: 'Reflections on traditional Colombian music and its roots in the Montes de María, the Eastern Plains, and beyond.',
      de: 'Reflexionen über traditionelle kolumbianische Musik und ihre Wurzeln in den Montes de María, den Östlichen Ebenen und darüber hinaus.',
    },
  },
];

export const dateLocale: Record<Lang, string> = { es: 'es-ES', en: 'en-US', de: 'de-DE' };
