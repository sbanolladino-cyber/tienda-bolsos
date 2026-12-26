import type { MetadataRoute } from "next";
const base = "https://solvibel-4ysphql3d-solvibel-studio.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
 const now = new Date();
 return [
  { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
  { url: base + "/nosotros", lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  { url: base + "/categoria/mujer", lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  { url: base + "/categoria/hombre", lastModified: now, changeFrequency: "weekly", priority: 0.8 },
  { url: base + "/categoria/ninos", lastModified: now, changeFrequency: "weekly", priority: 0.7 },
  { url: base + "/colecciones", lastModified: now, changeFrequency: "weekly", priority: 0.7 },
  { url: base + "/politicas-de-privacidad", lastModified: now, changeFrequency: "yearly", priority: 0.3 },
 ];
}
