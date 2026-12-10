import { Link, useLoaderData } from "@tanstack/react-router";
import Markdown from "react-markdown";
import { LEGAL_LANGUAGES, legalLanguageSearch } from "@/lib/legal-documents";

const languageLabels = { en: "Document language", fr: "Langue du document", id: "Bahasa dokumen" };
const settingsLabels = { en: "Cookie settings", fr: "Paramètres des cookies", id: "Pengaturan cookie" };

const markdownComponents = {
  h1: ({ children }) => <h1 className="h2 mb-5">{children}</h1>,
  h2: ({ children }) => <h2 className="h3 mt-9">{children}</h2>,
  h3: ({ children }) => <h3 className="mt-6 text-lg font-medium">{children}</h3>,
  p: ({ children }) => <p className="mt-3 leading-relaxed text-foreground/85">{children}</p>,
  ul: ({ children }) => <ul className="mt-3 list-disc space-y-1 pl-6 leading-relaxed text-foreground/85">{children}</ul>,
  ol: ({ children }) => <ol className="mt-3 list-decimal space-y-1 pl-6 leading-relaxed text-foreground/85">{children}</ol>,
  a: ({ children, href }) => <a href={href} className="break-words text-primary underline underline-offset-4">{children}</a>,
  code: ({ children }) => <code className="rounded bg-muted px-1 py-0.5 text-sm">{children}</code>,
};

export default function LegalDocument({ path, language, markdown }) {
  const settings = useLoaderData({ from: "__root__" });
  const showCookieSettings = (path === "/cookie-policy" || path === "/privacy") && (settings.ga4 || settings.meta);

  return (
    <article lang={language} className="container-x py-14 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <nav aria-label={languageLabels[language]} className="mb-8 flex flex-wrap gap-2">
          {LEGAL_LANGUAGES.map(({ code, name }) => (
            <Link
              key={code}
              to={path}
              search={legalLanguageSearch(code)}
              lang={code}
              hrefLang={code}
              aria-current={code === language ? "page" : undefined}
              activeOptions={{ exact: true, includeSearch: true }}
              className={`inline-flex min-h-10 items-center rounded-full border px-3.5 py-2 text-sm ${
                code === language
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-foreground hover:border-primary"
              }`}
            >
              {name}
            </Link>
          ))}
        </nav>

        {showCookieSettings && (
          <a href="#tracking-preferences" className="mb-5 inline-block text-sm text-primary underline underline-offset-4">
            {settingsLabels[language]}
          </a>
        )}

        <Markdown components={markdownComponents} skipHtml>{markdown}</Markdown>
      </div>
    </article>
  );
}
