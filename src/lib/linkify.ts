/** Morceau d'un texte : simple, ou cliquable si `href` est présent. */
export interface TextPart {
  text: string;
  href?: string;
}

// Trois formes : [libellé](/page-du-site), adresse https (sans la ponctuation
// qui la suit) et adresse e-mail.
const LINK = /\[([^\]]+)\]\((\/[a-z-]+)\)|https:\/\/\S*[^\s.,;:!?)»”]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;

/** Découpe un texte des pages publiques pour rendre ses adresses cliquables. */
export function splitLinks(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let end = 0;
  for (const match of text.matchAll(LINK)) {
    const [found, label, path] = match;
    const start = match.index ?? 0;
    if (start > end) parts.push({ text: text.slice(end, start) });
    if (path) parts.push({ text: label, href: path });
    else parts.push({ text: found, href: found.includes('@') ? `mailto:${found}` : found });
    end = start + found.length;
  }
  if (end < text.length) parts.push({ text: text.slice(end) });
  return parts;
}
