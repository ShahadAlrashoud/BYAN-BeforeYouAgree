import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TermClient from "./TermClient";
import JsonLd from "../../components/JsonLd";
import { GLOSSARY, bySlug, localized } from "@/data/glossary";
import { buildMetadata, getRequestLang } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return GLOSSARY.map((x) => ({ slug: x.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const term = bySlug(slug);
  if (!term) return {};
  const lang = await getRequestLang();
  const view = localized(term, lang);
  const title = lang === "ar" ? `${term.ar.term} | بيان` : `${term.en.term} | BYAN`;

  return buildMetadata({
    title,
    description: view.def,
    path: `/glossary/${slug}`,
    lang,
    hasArabic: true,
    noindex: false,
  });
}

export default async function TermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const term = bySlug(slug);
  if (!term) notFound();
  const lang = await getRequestLang();
  const view = localized(term, lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: view.term,
    description: view.def,
    inLanguage: view.lang,
    url: lang === "ar" ? `${SITE_URL}/ar/glossary/${slug}` : `${SITE_URL}/glossary/${slug}`,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: lang === "ar" ? "مصطلحات بيان" : "BYAN Glossary",
      url: lang === "ar" ? `${SITE_URL}/ar/glossary` : `${SITE_URL}/glossary`,
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <TermClient id={slug} />
    </>
  );
}