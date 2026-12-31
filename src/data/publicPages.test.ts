import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { splitLinks } from '../lib/linkify';
import { LegalDoc, privacyPolicy, termsOfService } from './legalContent';
import { deleteAccountPage, supportPage } from './supportContent';

const LANGUAGES = ['fr', 'en', 'ha'] as const;
const EMAIL = 'mailto:contact@karatou.academy';

const PAGES = [
  { path: '/privacy', docs: privacyPolicy, required: [EMAIL, 'https://policies.google.com/privacy', '/delete-account'] },
  { path: '/terms', docs: termsOfService, required: [EMAIL, 'https://www.youtube.com/t/terms', '/delete-account'] },
  { path: '/delete-account', docs: deleteAccountPage, required: [EMAIL] },
  { path: '/support', docs: supportPage, required: [EMAIL, 'https://verify.karatou.academy/verify', '/delete-account', '/privacy'] },
];

const read = (file: string) => readFileSync(resolve(__dirname, '../..', file), 'utf8');

/** Tous les textes d'une page, dans l'ordre d'affichage. */
const texts = (doc: LegalDoc) => [
  doc.title,
  doc.updated,
  doc.intro,
  ...doc.sections.flatMap((s) => [s.heading, ...s.body, ...(s.list ?? []), ...(s.action ? [s.action.label] : [])]),
];

const links = (doc: LegalDoc) => texts(doc).flatMap((text) => splitLinks(text).flatMap((part) => part.href ?? []));

/** Ce que les trois langues ont en commun : sections, paragraphes, étapes, bouton. */
const shape = (doc: LegalDoc) =>
  doc.sections.map((s) => [s.body.length, s.list?.length ?? 0, Boolean(s.numbered), Boolean(s.action)]);

describe.each(PAGES)('public page $path', ({ path, docs, required }) => {
  it.each(LANGUAGES)('has the same sections and links in %s as in French', (lang) => {
    expect(shape(docs[lang])).toEqual(shape(docs.fr));
    expect(links(docs[lang]).sort()).toEqual(links(docs.fr).sort());
  });

  it.each(LANGUAGES)('has no empty or repeated text in %s', (lang) => {
    const all = texts(docs[lang]);
    expect(all.filter((text) => !text.trim())).toEqual([]);
    // Les textes servent de clés React dans src/pages/Legal.tsx.
    expect(new Set(all).size).toBe(all.length);
  });

  it('is translated: no paragraph is left in another language', () => {
    const paragraphs = LANGUAGES.flatMap((lang) => docs[lang].sections.flatMap((section) => section.body));
    expect(new Set(paragraphs).size).toBe(paragraphs.length);
    expect(texts(docs.ha).join(' ')).toMatch(/[ɓɗƙƴ]/);
  });

  it('contains its required links and is in the sitemap', () => {
    expect(links(docs.fr)).toEqual(expect.arrayContaining(required));
    expect(read('public/sitemap.xml')).toContain(`<loc>https://verify.karatou.academy${path}</loc>`);
  });
});

describe('account deletion page (Google Play requirements)', () => {
  it.each(LANGUAGES)('names the app, then shows numbered steps and a ready-made email in %s', (lang) => {
    const { title, sections } = deleteAccountPage[lang];
    expect(title).toContain('Karatou Academy');
    expect(sections[0].numbered).toBe(true);
    expect(sections[0].list?.length).toBeGreaterThanOrEqual(4);
    expect(sections[1].action?.href).toMatch(/^mailto:contact@karatou\.academy\?subject=\S+$/);
  });
});

describe('splitLinks', () => {
  it('keeps the punctuation out of the link', () => {
    expect(splitLinks('Voir https://a.org/t/x. Écrire à contact@karatou.academy.')).toEqual([
      { text: 'Voir ' },
      { text: 'https://a.org/t/x', href: 'https://a.org/t/x' },
      { text: '. Écrire à ' },
      { text: 'contact@karatou.academy', href: 'mailto:contact@karatou.academy' },
      { text: '.' },
    ]);
  });

  it('reads a labelled link to a page of the site only', () => {
    expect(splitLinks('[Aide](/support)')).toEqual([{ text: 'Aide', href: '/support' }]);
    expect(splitLinks('[Aide](javascript:x)')).toEqual([{ text: '[Aide](javascript:x)' }]);
  });
});

describe('apple-app-site-association', () => {
  const PATH = '/.well-known/apple-app-site-association';
  const { applinks } = JSON.parse(read(`public${PATH}`)) as {
    applinks: { details: { appIDs: string[]; components: { '/': string; exclude?: boolean }[] }[] };
  };

  /** Règles d'Apple : `*` = zéro caractère ou plus, `?` = un seul, la première règle qui convient l'emporte. */
  const opensApp = (path: string) => {
    const rule = applinks.details[0].components.find((component) => {
      const pattern = component['/'].replace(/\*/g, '.*').replace(/\?/g, '.');
      return new RegExp(`^${pattern}$`).test(path);
    });
    return rule !== undefined && !rule.exclude;
  };

  it('names the iOS app', () => {
    expect(applinks.details.map((detail) => detail.appIDs)).toEqual([['DNPB788LKX.academy.karatou.app']]);
  });

  it.each(['/learn/kids-ia-jeunes', '/learn/kids-ia-jeunes/ki1'])('opens the app on %s', (path) => {
    expect(opensApp(path)).toBe(true);
  });

  it.each([
    '/', '/login', '/register', '/reset-password', '/verify', '/verify/KA-2026-INT-1A2B3C', '/verify-attestation',
    '/privacy', '/terms', '/support', '/delete-account', '/redeem/ABC', '/learn', '/learn/', '/learn/a/b/c',
  ])('leaves %s in the browser', (path) => {
    expect(opensApp(path)).toBe(false);
  });

  it('is declared as JSON to both hosts', () => {
    expect(read('.replit')).toContain(`path = "${PATH}"\nname = "Content-Type"\nvalue = "application/json"`);
    expect(read('public/_headers')).toContain(`${PATH}\n  Content-Type: application/json`);
  });
});
