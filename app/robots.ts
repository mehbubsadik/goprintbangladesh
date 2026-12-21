import type { MetadataRoute } from "next";
import { company } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (!company.indexable) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/quote.php" },
    sitemap: `https://${company.domain}/sitemap.xml`,
  };
}
