import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-28 text-center">
      <p className="font-display text-7xl font-bold text-lime">404</p>
      <h1 className="mt-4 text-3xl font-bold">পেজটি পাওয়া যায়নি</h1>
      <p className="mt-3 text-mist">লিংকটি ভুল হতে পারে বা পেজটি সরে গেছে।</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-lime px-7 py-3.5 font-semibold text-ink">হোমে ফিরুন</Link>
    </section>
  );
}
