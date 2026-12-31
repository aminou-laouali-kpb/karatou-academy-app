import { Link } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { useLanguage } from '../hooks/useLanguage';
import { splitLinks } from '../lib/linkify';
import { privacyPolicy, termsOfService, LegalDoc } from '../data/legalContent';
import { deleteAccountPage, supportPage } from '../data/supportContent';

const PAGES = [
  { to: '/support', label: 'footerSupport' },
  { to: '/delete-account', label: 'footerDeleteAccount' },
  { to: '/privacy', label: 'footerPrivacy' },
  { to: '/terms', label: 'footerTerms' },
];

const linkClass = 'text-blue-700 underline underline-offset-2 hover:text-blue-900 [overflow-wrap:anywhere]';

/** Espaces insécables du français : « : » ou un guillemet ne commence jamais une ligne. */
const keepTogether = (text: string) => text.replace(/« /g, '«\u00a0').replace(/ ([»:;?!])/g, '\u00a0$1');

/** Texte dont les adresses (page du site, https, e-mail) sont cliquables. */
function LinkedText({ text }: { text: string }) {
  return splitLinks(keepTogether(text)).map((part, index) => {
    if (!part.href) return part.text;
    return part.href.startsWith('/')
      ? <Link key={index} to={part.href} className={linkClass}>{part.text}</Link>
      : <a key={index} href={part.href} className={linkClass}>{part.text}</a>;
  });
}

function LegalList({ items, numbered }: { items: string[]; numbered?: boolean }) {
  const List = numbered ? 'ol' : 'ul';
  return (
    <List className={`${numbered ? 'list-decimal' : 'list-disc'} mt-3 space-y-2 pl-6 text-body text-gray-700 leading-relaxed`}>
      {items.map((item) => <li key={item}><LinkedText text={item} /></li>)}
    </List>
  );
}

function LegalLayout({ doc }: { doc: LegalDoc }) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Logo />
          <LanguageSwitcher />
        </div>
      </header>

      <main id="main-content" className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="font-heading text-h1 text-gray-900">{doc.title}</h1>
        <p className="text-body text-gray-500 mt-1">{doc.updated}</p>
        <p className="text-gray-700 leading-relaxed mt-4"><LinkedText text={doc.intro} /></p>

        <div className="mt-8 space-y-8">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-title text-gray-900 mb-2"><LinkedText text={section.heading} /></h2>
              <div className="space-y-2">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-body text-gray-700 leading-relaxed"><LinkedText text={paragraph} /></p>
                ))}
              </div>
              {section.list && <LegalList items={section.list} numbered={section.numbered} />}
              {section.action && (
                <a
                  href={section.action.href}
                  className="mt-4 inline-flex min-h-[44px] items-center rounded-xl bg-blue-700 px-5 py-2.5 text-body font-semibold text-white hover:bg-blue-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  {section.action.label}
                </a>
              )}
            </section>
          ))}
        </div>

        <nav aria-label={t('footerNavigation')} className="mt-10 border-t border-gray-200 pt-6 flex flex-wrap gap-x-6 gap-y-3">
          {PAGES.map((page) => (
            <Link key={page.to} to={page.to} className="text-body text-blue-700 hover:underline">{t(page.label)}</Link>
          ))}
        </nav>
        <p className="mt-6">
          <Link to="/" className="text-blue-600 font-medium hover:underline">{t('backHome')}</Link>
        </p>
      </main>
    </div>
  );
}

export function PrivacyPolicy() {
  const { lang } = useLanguage();
  return <LegalLayout doc={privacyPolicy[lang]} />;
}

export function TermsOfService() {
  const { lang } = useLanguage();
  return <LegalLayout doc={termsOfService[lang]} />;
}

/** Suppression du compte : adresse demandée par Google Play, lisible sans connexion. */
export function DeleteAccount() {
  const { lang } = useLanguage();
  return <LegalLayout doc={deleteAccountPage[lang]} />;
}

/** Aide et contact : adresse d'assistance donnée à l'App Store et à Google Play. */
export function Support() {
  const { lang } = useLanguage();
  return <LegalLayout doc={supportPage[lang]} />;
}
