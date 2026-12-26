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
  { url: base + "/terminos-y-condiciones", lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  { url: base + "/cambios-y-devoluciones", lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  { url: base + "/envios-y-entregas", lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  { url: base + "/preguntas-frecuentes", lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  { url: base + "/contacto", lastModified: now, changeFrequency: "monthly", priority: 0.5 },
 ];
}
