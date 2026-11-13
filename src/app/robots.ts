import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/kebijakan-privasi"],
    },
    sitemap: "https://herobap.id/sitemap.xml",
  };
}
