import Image from "next/image";
import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import { ArrowIcon, WhatsAppIcon, categoryIcons } from "@/components/icons";
import { audiences, categoryBn, faqs, steps } from "@/lib/content";
import { categories, company, whatsappLink } from "@/lib/site";
import { jsonLd, localBusiness } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(localBusiness()) }} />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(70%_70%_at_50%_30%,#000,transparent)]" />
        <div className="glow absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:pt-28">
          <div className="rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-sm text-mist">
              <span className="h-2 w-2 rounded-full bg-lime" /> গুলশান, ঢাকা
            </p>
            <h1 className="mt-6 text-[2.6rem] font-bold leading-[1.12] md:text-6xl">
              আপনার ব্র্যান্ডের <span className="text-lime">প্যাকেজিং</span> ও প্রিন্ট, এক জায়গায়।
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
              বক্স, শপিং ব্যাগ, লেবেল, স্টেশনারি আর কর্পোরেট গিফট। ১০০০ পিস থেকে অর্ডার।
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/quote/" className="inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 font-semibold text-ink transition hover:brightness-110">
                কোটেশন নিন <ArrowIcon className="h-5 w-5" />
              </Link>
              <a href={whatsappLink("আসসালামু আলাইকুম, GoPrint Bangladesh এর পণ্য সম্পর্কে জানতে চাই।")} target="_blank" rel="noopener noreferrer" data-track="whatsapp"
                 className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold transition hover:border-[#25D366] hover:text-[#25D366]">
                <WhatsAppIcon className="h-5 w-5" /> WhatsApp
              </a>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-md">
            <div className="absolute inset-0 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-indigo-3 via-indigo to-ink" />
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-3xl bg-lime" />
            <div className="absolute -bottom-5 -left-5 h-16 w-16 rounded-full border-2 border-lime" />
            <Image src="/brand/mark-white.png" alt="" width={122} height={122} className="absolute inset-0 m-auto h-1/2 w-1/2 object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)]" />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-5 py-20" id="products">
        <h2 className="text-3xl font-bold md:text-4xl">আমরা যা প্রিন্ট করি</h2>
        <p className="mt-3 text-mist">পাঁচটি ক্যাটাগরিতে ১৯টি পণ্য।</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const Icon = categoryIcons[c.slug];
            return (
              <Link key={c.slug} href={`/category/${c.slug}/`}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-indigo/50 p-7 transition hover:-translate-y-1 hover:border-lime/60">
                <Icon className="h-12 w-12 text-lime" />
                <h3 className="mt-6 text-xl font-semibold">{categoryBn[c.slug].name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-mist">{categoryBn[c.slug].blurb}</p>
                <p className="mt-5 flex items-center gap-2 text-sm text-lime">
                  {c.products.length}টি পণ্য <ArrowIcon className="h-4 w-4 transition group-hover:translate-x-1" />
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-white/10 bg-indigo/30">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-3xl font-bold md:text-4xl">অর্ডার হয় চার ধাপে</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {steps.map((s) => (
              <li key={s.n} className="rounded-3xl border border-white/10 bg-ink/50 p-6">
                <span className="font-display text-4xl text-lime">{s.n}</span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-mist">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl bg-lime p-8 text-ink">
            <p className="font-display text-5xl font-bold">৫ বছর</p>
            <p className="mt-3 font-medium">গত ৫ বছর ধরে প্যাকেজিং ও প্রিন্ট নিয়ে কাজ।</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-indigo/50 p-8">
            <p className="font-display text-5xl font-bold text-lime">১০০০</p>
            <p className="mt-3 text-mist">পিস থেকে অর্ডার শুরু।</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-indigo/50 p-8">
            <p className="font-display text-5xl font-bold text-lime">সরাসরি</p>
            <p className="mt-3 text-mist">WhatsApp বা ফোনে আমাদের সাথে কথা বলুন।</p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <span className="mr-2 self-center text-mist">যাদের জন্য:</span>
          {audiences.map((a) => (
            <span key={a} className="rounded-full border border-white/15 px-4 py-2 text-sm text-mist">{a}</span>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 pb-20">
        <h2 className="text-3xl font-bold md:text-4xl">সাধারণ প্রশ্ন</h2>
        <div className="mt-8 divide-y divide-white/10 rounded-3xl border border-white/10 bg-indigo/40">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-medium">
                {f.q}
                <span className="text-lime transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-mist">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing CTA with form */}
      <section className="relative border-t border-white/10 bg-indigo/40" id="quote">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">কোটেশন চাইতে ফর্মটি পূরণ করুন</h2>
            <p className="mt-4 text-mist">আপনার প্রয়োজন জানান। আমরা ফোন বা WhatsApp এ যোগাযোগ করব।</p>
            <p className="mt-8 text-sm text-mist/80">{company.address}</p>
            <a href={`tel:${company.phoneTel}`} className="mt-2 block text-lg text-lime" data-track="call">{company.phoneDisplay}</a>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
