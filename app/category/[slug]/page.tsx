import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon, categoryIcons } from "@/components/icons";
import { categoryBn } from "@/lib/content";
import { breadcrumbs, jsonLd } from "@/lib/schema";
import { categories, company } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = categoryBn[slug];
  if (!c) return {};
  return {
    title: c.name,
    description: `${c.blurb} ${company.moq} পিস থেকে অর্ডার। GoPrint Bangladesh, গুলশান, ঢাকা।`,
    alternates: { canonical: `/category/${slug}/` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) notFound();
  const bn = categoryBn[slug];
  const Icon = categoryIcons[slug];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(breadcrumbs([{ name: "হোম", path: "/" }, { name: bn.name, path: `/category/${slug}/` }])),
        }}
      />
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(70%_90%_at_30%_0%,#000,transparent)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-20">
          <nav className="text-sm text-mist" aria-label="breadcrumb">
            <Link href="/" className="hover:text-white">হোম</Link> / <span className="text-white">{bn.name}</span>
          </nav>
          <div className="mt-6 flex items-start gap-5">
            <Icon className="h-14 w-14 shrink-0 text-lime" />
            <div>
              <h1 className="text-4xl font-bold md:text-5xl">{bn.name}</h1>
              <p className="mt-3 max-w-xl text-lg text-mist">{bn.blurb}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cat.products.map((p) => (
            <Link key={p.slug} href={`/product/${p.slug}/`}
              className="group flex items-center justify-between rounded-3xl border border-white/10 bg-indigo/50 p-6 transition hover:-translate-y-1 hover:border-lime/60">
              <div>
                <h2 className="text-lg font-semibold">{p.nameBn}</h2>
                <p className="mt-1 text-sm text-mist">{company.moq} পিস থেকে</p>
              </div>
              <ArrowIcon className="h-5 w-5 text-lime transition group-hover:translate-x-1" />
            </Link>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-lime p-8 text-ink md:flex md:items-center md:justify-between">
          <p className="text-xl font-semibold">দাম জানতে পণ্য, সাইজ আর পরিমাণ জানান।</p>
          <Link href="/quote/" className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-white md:mt-0">
            কোটেশন নিন <ArrowIcon className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
