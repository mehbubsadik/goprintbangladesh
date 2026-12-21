import Image from "next/image";
import Link from "next/link";
import { categories, company } from "@/lib/site";
import { categoryBn } from "@/lib/content";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label="GoPrint Bangladesh হোম">
          <Image src="/brand/logo-white.png" alt="GoPrint Bangladesh" width={762} height={208} className="h-9 w-auto" priority />
        </Link>

        <nav className="hidden items-center gap-7 text-[15px] text-mist lg:flex" aria-label="প্রধান মেনু">
          {categories.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}/`} className="transition hover:text-white">
              {categoryBn[c.slug].name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={`tel:${company.phoneTel}`} className="hidden text-sm text-mist transition hover:text-white md:block" data-track="call">
            {company.phoneDisplay}
          </a>
          <Link href="/quote/" className="rounded-full bg-lime px-5 py-2 text-sm font-semibold text-ink transition hover:brightness-110">
            কোটেশন নিন
          </Link>
          <details className="relative lg:hidden">
            <summary className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15" aria-label="মেনু">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div className="absolute right-0 mt-3 w-64 rounded-2xl border border-white/10 bg-indigo p-3 shadow-2xl">
              {categories.map((c) => (
                <Link key={c.slug} href={`/category/${c.slug}/`} className="block rounded-xl px-4 py-3 text-mist hover:bg-white/5 hover:text-white">
                  {categoryBn[c.slug].name}
                </Link>
              ))}
              <a href={`tel:${company.phoneTel}`} className="mt-1 block rounded-xl px-4 py-3 text-sm text-lime">
                {company.phoneDisplay}
              </a>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
