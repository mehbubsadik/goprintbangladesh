"use client";

import { useRef, useState } from "react";
import { allProducts, whatsappLink } from "@/lib/site";
import { categoryBn } from "@/lib/content";
import { WhatsAppIcon } from "./icons";

type Status = "idle" | "sending" | "done" | "error";

declare global {
  interface Window {
    gpTrack?: (event: string) => void;
  }
}

const field =
  "w-full rounded-xl border border-white/15 bg-ink/60 px-4 py-3 text-white placeholder:text-mist/50 outline-none transition focus:border-lime focus:ring-2 focus:ring-lime/30";

export default function QuoteForm({ defaultProduct = "" }: { defaultProduct?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const openedAt = useRef(Date.now());
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("elapsed", String(Date.now() - openedAt.current));
    setStatus("sending");
    try {
      const res = await fetch("/quote.php", { method: "POST", body: data });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.ok) {
        window.gpTrack?.("Lead");
        form.reset();
        setStatus("done");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  function whatsappMessage() {
    const f = formRef.current;
    const v = (n: string) => ((f?.elements.namedItem(n) as HTMLInputElement | null)?.value ?? "").trim();
    const lines = [
      "আসসালামু আলাইকুম, কোটেশন চাই।",
      v("product") && `পণ্য: ${v("product")}`,
      v("size") && `সাইজ: ${v("size")}`,
      v("quantity") && `পরিমাণ: ${v("quantity")}`,
      v("deadline") && `কবে লাগবে: ${v("deadline")}`,
      v("name") && `নাম: ${v("name")}`,
    ].filter(Boolean);
    return whatsappLink(lines.join("\n"));
  }

  if (status === "done") {
    return (
      <div className="rounded-3xl border border-lime/40 bg-lime/10 p-8 text-center">
        <p className="font-display text-2xl text-lime">ধন্যবাদ, আপনার অনুরোধ পেয়েছি।</p>
        <p className="mt-3 text-mist">আমরা আপনার দেওয়া নম্বরে যোগাযোগ করব। দ্রুত কথা বলতে চাইলে WhatsApp এ মেসেজ দিন।</p>
        <a href={whatsappLink("আসসালামু আলাইকুম, এইমাত্র কোটেশন ফর্ম পূরণ করেছি।")} target="_blank" rel="noopener noreferrer" data-track="whatsapp"
           className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-ink">
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp এ মেসেজ দিন
        </a>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-white/10 bg-indigo/50 p-6 md:p-8" noValidate={false}>
      {/* honeypot: real visitors never see or fill this */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-mist">আপনার নাম
          <input className={field} name="name" required maxLength={80} placeholder="নাম লিখুন" autoComplete="name" />
        </label>
        <label className="grid gap-2 text-sm text-mist">ফোন / WhatsApp নম্বর
          <input className={field} name="phone" required inputMode="tel" maxLength={20} placeholder="01XXXXXXXXX" autoComplete="tel" />
        </label>
      </div>

      <label className="grid gap-2 text-sm text-mist">কোন পণ্য
        <select className={field} name="product" required defaultValue={defaultProduct}>
          <option value="" disabled>পণ্য বেছে নিন</option>
          {Object.keys(categoryBn).map((slug) => (
            <optgroup key={slug} label={categoryBn[slug].name}>
              {allProducts.filter((p) => p.categorySlug === slug).map((p) => (
                <option key={p.slug} value={p.nameBn}>{p.nameBn}</option>
              ))}
            </optgroup>
          ))}
          <option value="অন্য কিছু">অন্য কিছু</option>
        </select>
      </label>

      <div className="grid gap-4 md:grid-cols-3">
        <label className="grid gap-2 text-sm text-mist">সাইজ
          <input className={field} name="size" maxLength={80} placeholder="যেমন 4x6 ইঞ্চি" />
        </label>
        <label className="grid gap-2 text-sm text-mist">পরিমাণ (পিস)
          <input className={field} name="quantity" required inputMode="numeric" maxLength={12} placeholder="১০০০ বা বেশি" />
        </label>
        <label className="grid gap-2 text-sm text-mist">কবে নাগাদ লাগবে
          <input className={field} name="deadline" maxLength={60} placeholder="যেমন ১৫ দিনের মধ্যে" />
        </label>
      </div>

      <label className="grid gap-2 text-sm text-mist">আরও কিছু জানাতে চাইলে
        <textarea className={field} name="message" rows={3} maxLength={800} placeholder="কাগজ, রঙ, ডিজাইন বা অন্য কোনো তথ্য" />
      </label>

      <p className="text-sm text-mist/80">ডিজাইন বা লোগো ফাইল থাকলে ফর্ম পাঠানোর পর WhatsApp এ দিয়ে দিন।</p>

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-200">
          ফর্ম পাঠানো যায়নি। নিচের WhatsApp বাটনে তথ্য পাঠিয়ে দিন, অথবা {`${"০১৮৫৩-৩২৩৭৪৯"}`} নম্বরে ফোন করুন।
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button type="submit" disabled={status === "sending"}
          className="rounded-full bg-lime px-8 py-3.5 font-semibold text-ink transition hover:brightness-110 disabled:opacity-60">
          {status === "sending" ? "পাঠানো হচ্ছে..." : "কোটেশন চাই"}
        </button>
        <a href="#" onClick={(e) => { e.preventDefault(); window.gpTrack?.("Contact"); window.open(whatsappMessage(), "_blank", "noopener"); }}
           className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 font-semibold text-white transition hover:border-[#25D366] hover:text-[#25D366]">
          <WhatsAppIcon className="h-5 w-5" /> WhatsApp এ পাঠান
        </a>
      </div>
    </form>
  );
}
