import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import QuoteForm from "@/components/QuoteForm";
import { ArrowIcon, WhatsAppIcon, categoryIcons } from "@/components/icons";
import { categoryBn, quoteChecklist } from "@/lib/content";
import { breadcrumbs, jsonLd } from "@/lib/schema";
import { allProducts, categories, company, whatsappLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = allProducts.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.nameBn,
    description: `${p.nameBn} প্রিন্ট, ${company.moq} পিস থেকে অর্ডার। GoPrint Bangladesh, গুলশান, ঢাকা। কোটেশনের জন্য যোগাযোগ করুন।`,
    alternates: { canonical: `/product/${slug}/` },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = allProducts.find((x) => x.slug === slug);
  if (!p) notFound();
  const cat = categories.find((c) => c.slug === p.categorySlug)!;
  const bn = categoryBn[p.categorySlug];
  const Icon = categoryIcons[p.categorySlug];
  const related = cat.products.filter((x) => x.slug !== slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbs([
              { name: "হোম", path: "/" },
              { name: bn.name, path: `/category/${p.categorySlug}/` },
              { name: p.nameBn, path: `/product/${slug}/` },
            ]),
          ),
        }}
      />
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(70%_90%_at_30%_0%,#000,transparent)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:py-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <nav className="text-sm text-mist" aria-label="breadcrumb">
              <Link href="/" className="hover:text-white">হোম</Link> /{" "}
              <Link href={`/category/${p.categorySlug}/`} className="hover:text-white">{bn.name}</Link> /{" "}
              <span className="text-white">{p.nameBn}</span>
            </nav>
            <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">{p.nameBn}</h1>
            <p className="mt-4 inline-flex rounded-full bg-lime px-4 py-1.5 text-sm font-semibold text-ink">
              {company.moq} পিস থেকে অর্ডার
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-semibold text-ink">
                কোটেশন নিন <ArrowIcon className="h-5 w-5" />
              </a>
              <a href={whatsappLink(`আসসালামু আলাইকুম, "${p.nameBn}" এর কোটেশন চাই।`)} target="_blank" rel="noopener noreferrer" data-track="whatsapp"
                 className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-semibold transition hover:border-[#25D366] hover:text-[#25D366]">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp
              </a>
            </div>
          </div>
          <div className="mx-auto flex aspect-square w-full max-w-xs items-center justify-center rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-indigo-3 via-indigo to-ink">
            <Icon className="h-1/2 w-1/2 text-lime" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">দাম জানতে যা জানাবেন</h2>
          <ul className="mt-6 space-y-3">
            {quoteChecklist.map((t) => (
              <li key={t} className="flex gap-3 text-mist">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-lime" /> {t}
              </li>
            ))}
          </ul>
          {related.length > 0 && (
            <div className="mt-10">
              <h2 className="text-lg font-semibold">{bn.name} ক্যাটাগরির আরও পণ্য</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {related.map((r) => (
                  <Link key={r.slug} href={`/product/${r.slug}/`} className="rounded-full border border-white/15 px-4 py-2 text-sm text-mist transition hover:border-lime hover:text-lime">
                    {r.nameBn}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
        <div id="quote" className="scroll-mt-24">
          <QuoteForm defaultProduct={p.nameBn} />
        </div>
      </section>
    </>
  );
}
