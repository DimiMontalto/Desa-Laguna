import { useLoaderData } from "@tanstack/react-router";
import LegalDocument from "@/components/site/LegalDocument";
import { LEGAL_DOCUMENTS, legalLanguage } from "@/lib/legal-documents";
import { pageHead } from "@/lib/seo";

const documents = import.meta.glob("../content/legal/*.md", { query: "?raw", import: "default" });

export function legalRoute(path) {
  const { file } = LEGAL_DOCUMENTS[path];

  function LegalPage() {
    const { language, markdown } = useLoaderData({ from: `/_site${path}` });
    return <LegalDocument path={path} language={language} markdown={markdown} />;
  }

  return {
    validateSearch: (search) => search.docLang === "id" ? { docLang: "id" } : {},
    loaderDeps: ({ search }) => ({ language: legalLanguage(search) }),
    loader: async ({ deps: { language } }) => ({
      language,
      markdown: await documents[`../content/legal/${language}-${file}.md`](),
    }),
    head: ({ match }) => pageHead(path, legalLanguage(match.search)),
    component: LegalPage,
  };
}
