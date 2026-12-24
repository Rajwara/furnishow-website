import { products, type Product } from "./products";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/**
 * Products matching a search, best first. Every word must appear in the name, category,
 * tags, materials or description; matches in the name rank highest.
 */
export function searchProducts(query: string): Product[] {
  const words = norm(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return products
    .map((p) => {
      const name = norm(p.name);
      const rest = norm([p.category, ...p.tags, p.summary, ...p.details.material, ...p.details.description].join(" "));
      let score = 0;
      for (const w of words) {
        // "sofas" should still find "Sofa Sets": try the word without a trailing s too.
        const stem = w.length > 3 && w.endsWith("s") ? w.slice(0, -1) : w;
        if (name.includes(w) || name.includes(stem)) score += name.startsWith(stem) ? 4 : 3;
        else if (rest.includes(w) || rest.includes(stem)) score += 1;
        else return null;
      }
      return { p, score };
    })
    .filter((r): r is { p: Product; score: number } => !!r)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.p);
}
