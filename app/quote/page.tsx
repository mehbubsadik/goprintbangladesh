import type { Metadata } from "next";
import QuoteForm from "@/components/QuoteForm";
import { quoteChecklist } from "@/lib/content";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "কোটেশন নিন",
  description: "GoPrint Bangladesh এ প্যাকেজিং ও প্রিন্টের কোটেশন চান। পণ্য, সাইজ আর পরিমাণ জানান, আমরা যোগাযোগ করব।",
  alternates: { canonical: "/quote/" },
};

export default function QuotePage() {
  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:py-20 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <h1 className="text-4xl font-bold md:text-5xl">কোটেশন নিন</h1>
        <p className="mt-4 text-lg text-mist">এই তথ্যগুলো জানালে দাম আর সময় দ্রুত জানাতে পারব:</p>
        <ul className="mt-6 space-y-3">
          {quoteChecklist.map((t) => (
            <li key={t} className="flex gap-3 text-mist">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-lime" /> {t}
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-mist/80">{company.address}</p>
        <a href={`tel:${company.phoneTel}`} className="mt-2 block text-lg text-lime" data-track="call">{company.phoneDisplay}</a>
      </div>
      <QuoteForm />
    </section>
  );
}
