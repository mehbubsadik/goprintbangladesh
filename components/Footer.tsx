import Image from "next/image";
import Link from "next/link";
import { categories, company } from "@/lib/site";
import { categoryBn } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-indigo/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Image src="/brand/logo-white.png" alt="GoPrint Bangladesh" width={762} height={208} className="h-10 w-auto" />
          <p className="mt-5 max-w-xs text-mist">{company.tagline}</p>
          <div className="mt-6 flex gap-3 text-sm">
            <a href={company.facebook} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-mist transition hover:border-lime hover:text-lime">Facebook</a>
            <a href={company.instagram} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-mist transition hover:border-lime hover:text-lime">Instagram</a>
            <a href={company.youtube} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-4 py-2 text-mist transition hover:border-lime hover:text-lime">YouTube</a>
          </div>
        </div>

        <div>
          <h2 className="font-display text-sm uppercase tracking-widest text-lime">পণ্য</h2>
          <ul className="mt-5 space-y-3 text-mist">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}/`} className="transition hover:text-white">{categoryBn[c.slug].name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm uppercase tracking-widest text-lime">যোগাযোগ</h2>
          <ul className="mt-5 space-y-3 text-mist">
            <li><a href={`tel:${company.phoneTel}`} className="transition hover:text-white" data-track="call">{company.phoneDisplay}</a></li>
            {company.email && <li><a href={`mailto:${company.email}`} className="transition hover:text-white">{company.email}</a></li>}
            <li className="leading-relaxed">{company.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-mist/70">
        © {new Date().getFullYear()} {company.name}
      </div>
    </footer>
  );
}
