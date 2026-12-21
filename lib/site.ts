// Single source of truth for company details and the product catalogue.
// Contact details come from the GoPrint Facebook page (facebook.com/Goprintbd).
// URL slugs match the existing WordPress site (/category/<slug>/, /product/<slug>/)
// so search rankings and old links keep working after the switch.

export const company = {
  name: "GoPrint Bangladesh",
  domain: "goprintbangladesh.com",
  tagline: "Your Trusted Partner for Quality Packaging Solutions.",
  phoneDisplay: "+880 1853-323749",
  phoneTel: "+8801853323749",
  whatsappNumber: "8801853323749",
  email: "goprintbangladesh@gmail.com" as string | null,
  instagram: "https://www.instagram.com/goprint_bangladesh",
  youtube: "https://www.youtube.com/@GoPrintBangladesh",
  address: "Level-4, House 53-55, Road 3, Block-B, Niketan, Gulshan-1212, Dhaka",
  facebook: "https://www.facebook.com/Goprintbd",
  moq: 1000,
  // Set to true only when the team confirms the site should be indexed.
  indexable: false,
} as const;

export type Product = { slug: string; nameBn: string };
export type Category = { slug: string; nameEn: string; products: Product[] };

export const categories: Category[] = [
  {
    slug: "box",
    nameEn: "Box & Packaging",
    products: [
      { slug: "product-box", nameBn: "কাস্টম প্রোডাক্ট বক্স" },
      { slug: "tissue-box", nameBn: "টিস্যু বক্স" },
    ],
  },
  {
    slug: "shopping-bag",
    nameEn: "Shopping Bag",
    products: [{ slug: "shopping-bag", nameBn: "কাস্টম শপিং ব্যাগ" }],
  },
  {
    slug: "label-sticker",
    nameEn: "Label & Sticker",
    products: [{ slug: "product-label", nameBn: "প্রোডাক্ট লেবেল ও কোম্পানি স্টিকার" }],
  },
  {
    slug: "stationery",
    nameEn: "Stationery",
    products: [
      { slug: "business-card", nameBn: "বিজনেস কার্ড" },
      { slug: "money-receipt", nameBn: "মানি রিসিট" },
      { slug: "voucher-challan-book", nameBn: "ভাউচার / চালান বই" },
      { slug: "letterpad", nameBn: "লেটারপ্যাড" },
      { slug: "slip-pad", nameBn: "স্লিপপ্যাড" },
      { slug: "envelope", nameBn: "খাম / এনভেলপ" },
      { slug: "invitation-card", nameBn: "ইনভিটেশন কার্ড" },
      { slug: "brochure", nameBn: "ব্রসিয়ার" },
      { slug: "flyer", nameBn: "ফ্লাইয়ার" },
    ],
  },
  {
    slug: "corporate-gifts",
    nameEn: "Corporate & Gifts",
    products: [
      { slug: "id-card", nameBn: "আইডি কার্ড" },
      { slug: "membership-card", nameBn: "মেশিন-রিডেবল মেম্বারশিপ কার্ড" },
      { slug: "banner", nameBn: "ব্যানার" },
      { slug: "mug", nameBn: "মগ" },
      { slug: "pen", nameBn: "কলম" },
      { slug: "corporate-gift", nameBn: "কর্পোরেট গিফট আইটেম" },
    ],
  },
];

export const allProducts = categories.flatMap((c) =>
  c.products.map((p) => ({ ...p, categorySlug: c.slug, categoryEn: c.nameEn })),
);

export const whatsappLink = (message: string) =>
  `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
