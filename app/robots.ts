import type { MetadataRoute } from "next";
const base = "https://solvibel-4ysphql3d-solvibel-studio.vercel.app";
export default function robots(): MetadataRoute.Robots {
 return {
  rules: [{ userAgent: "*", allow: "/", disallow: ["/admin/", "/auth/"] }],
  sitemap: base + "/sitemap.xml",
  host: base,
 };
}
