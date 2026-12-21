import { company } from "./site";

const base = `https://${company.domain}`;

export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

export function localBusiness() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    url: base,
    image: `${base}/og-image.jpg`,
    logo: `${base}/icon.png`,
    telephone: company.phoneTel,
    ...(company.email ? { email: company.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Level-4, House 53-55, Road 3, Block-B, Niketan",
      addressLocality: "Gulshan, Dhaka",
      postalCode: "1212",
      addressCountry: "BD",
    },
    sameAs: [company.facebook, company.instagram, company.youtube],
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${base}${it.path}`,
    })),
  };
}
