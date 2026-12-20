import { Product } from '../types';

export interface ProductGroup {
  key: string;
  name: string;
  category: Product['category'];
  image: string;
  description: string;
  tastingNotes: string[];
  abv: string;
  isFeatured: boolean;
  variants: Product[];
}

export function formatVolume(volume: string): string {
  const v = (volume || '').trim().toLowerCase().replace(/\s+/g, '');
  if (v === '1000ml' || v === '1l' || v === '1ltr' || v === '1liter' || v === '1litre') {
    return '1L';
  }
  if (v === '1500ml' || v === '1.5l' || v === '1.5ltr') {
    return '1.5L';
  }
  if (v === '750ml') return '750ml';
  if (v === '700ml') return '700ml';
  return (volume || '').trim();
}

function volumeRank(volume: string): number {
  const formatted = formatVolume(volume).toLowerCase();
  const match = formatted.match(/^([\d.]+)(ml|l)$/);
  if (!match) return 99999;
  const num = parseFloat(match[1]);
  return match[2] === 'l' ? num * 1000 : num;
}

export function getBaseProductName(name: string): string {
  return name
    .replace(/\s*\(\s*\d+(?:\.\d+)?\s*(?:ml|l|ltr|liter|litre)\s*\)\s*$/i, '')
    .trim();
}

const NAME_ALIASES: Record<string, string> = {
  'glenfiddich 18 year old small batch': 'glenfiddich 18 year old',
  'the glenlivet 15 year old french oak reserve': 'the glenlivet 15 year old',
  'ketel one handcrafted vodka': 'ketel one vodka',
  'smirnoff no 21 vodka': 'smirnoff vodka',
};

function normalizeGroupKey(product: Product): string {
  const base = getBaseProductName(product.name)
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[^a-z0-9'\s&-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const canonical = NAME_ALIASES[base] ?? base;
  return `${product.category}::${canonical}`;
}

export function groupProducts(products: Product[]): ProductGroup[] {
  const map = new Map<string, Product[]>();

  for (const product of products) {
    const key = normalizeGroupKey(product);
    const list = map.get(key);
    if (list) {
      list.push(product);
    } else {
      map.set(key, [product]);
    }
  }

  const groups: ProductGroup[] = [];

  for (const [key, rawVariants] of map.entries()) {
    const variants = [...rawVariants].sort((a, b) => {
      const rankDiff = volumeRank(a.volume) - volumeRank(b.volume);
      if (rankDiff !== 0) return rankDiff;
      return a.price - b.price;
    });

    // Prefer a variant with an image for the shared card photo (and featured/richest copy for metadata)
    const imageVariant =
      variants.find((v) => v.image?.trim()) ?? variants[0];
    const richVariant =
      variants.find((v) => v.isFeatured) ??
      [...variants].sort((a, b) => (b.description?.length || 0) - (a.description?.length || 0))[0];

    // Pick the cleanest base name (shortest when multiple variants share an alias)
    const displayName = variants
      .map((v) => getBaseProductName(v.name))
      .sort((a, b) => a.length - b.length)[0];

    groups.push({
      key,
      name: displayName,
      category: variants[0].category,
      image: imageVariant.image?.trim() || '',
      description: richVariant.description || variants[0].description,
      tastingNotes: richVariant.tastingNotes?.length ? richVariant.tastingNotes : variants[0].tastingNotes,
      abv: richVariant.abv || variants[0].abv,
      isFeatured: variants.some((v) => Boolean(v.isFeatured)),
      variants,
    });
  }

  return groups;
}
